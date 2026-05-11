/**
 * Database Schema & Dummy Data Generator
 * 
 * Collections:
 * - users: {uid, role, name, phone, email, branchId}
 * - products: {id, name, nameTa, category, price, type, unit, stock, lowStockAlert}
 * - customers: {id, type, name, phone, balance, creditLimit, address, gstin}
 * - bills: {id, billNo, date, time, customerId, customerName, items: [], subtotal, charges, total, status, paymentMethod, createdBy}
 * - transactions: {id, date, type, entityId, amount, description, method}
 */

// Dummy Data for Local / Demo Mode
const dummyData = {
    products: [
        { id: 'p1', name: 'Tomato (Local)', category: 'Vegetables', price: 40, unit: 'KG', stock: 500, color: 'danger' },
        { id: 'p2', name: 'Onion (Nasik)', category: 'Vegetables', price: 30, unit: 'KG', stock: 1200, color: 'warning' },
        { id: 'p3', name: 'Potato (Agra)', category: 'Vegetables', price: 25, unit: 'KG', stock: 2000, color: 'success' },
        { id: 'p4', name: 'Carrot (Ooty)', category: 'Vegetables', price: 60, unit: 'KG', stock: 200, color: 'warning' },
        { id: 'p5', name: 'Cabbage', category: 'Vegetables', price: 20, unit: 'KG', stock: 300, color: 'success' },
        { id: 'p6', name: 'Apple (Shimla)', category: 'Fruits', price: 120, unit: 'Box', stock: 50, color: 'danger' },
        { id: 'p7', name: 'Banana (Robusta)', category: 'Fruits', price: 400, unit: 'Bunch', stock: 100, color: 'warning' },
        { id: 'p8', name: 'Lemon', category: 'Vegetables', price: 80, unit: 'Sack', stock: 20, color: 'success' },
    ],
    categories: [
        { id: 'cat1', name: 'Vegetables' },
        { id: 'cat2', name: 'Fruits' },
        { id: 'cat3', name: 'Other' }
    ],
    units: [
        { id: 'u1', name: 'KG' },
        { id: 'u2', name: 'Box' },
        { id: 'u3', name: 'Bunch' },
        { id: 'u4', name: 'Sack' },
        { id: 'u5', name: 'Piece' }
    ],
    customers: [
        { id: 'c1', name: 'Walk-in Customer', phone: '', type: 'Retail', balance: 0 },
        { id: 'c2', name: 'Rajesh Hotel', phone: '9876543210', type: 'Wholesale', balance: 5000 },
        { id: 'c3', name: 'Murugan Supermarket', phone: '9876543211', type: 'Wholesale', balance: -1500 },
        { id: 'c4', name: 'Anand Traders', phone: '9876543212', type: 'Credit', balance: 12500 }
    ],
    bills: []
};

// Simple local storage wrapper for offline functionality
const LocalDB = {
    save: function(key, data) {
        localStorage.setItem('vmasterbilling_' + key, JSON.stringify(data));
    },
    load: function(key) {
        const data = localStorage.getItem('vmasterbilling_' + key);
        return data ? JSON.parse(data) : null;
    },
    init: function() {
        if (!this.load('products')) this.save('products', dummyData.products);
        if (!this.load('customers')) this.save('customers', dummyData.customers);
        if (!this.load('bills')) this.save('bills', dummyData.bills);
        if (!this.load('categories')) this.save('categories', dummyData.categories);
        if (!this.load('units')) this.save('units', dummyData.units);
        if (!this.load('billNo')) this.save('billNo', 1001);
    },
    getCategories: function() { return this.load('categories'); },
    getUnits: function() { return this.load('units'); },
    getProducts: function() { return this.load('products'); },
    getCustomers: function() { return this.load('customers'); },
    getBills: function() { return this.load('bills'); },
    addBill: function(bill) {
        const bills = this.load('bills') || [];
        bills.unshift(bill); // Add to top
        this.save('bills', bills);
        
        // Update bill counter
        let billNo = this.load('billNo') || 1000;
        this.save('billNo', billNo + 1);
        
        // Update customer balance locally
        if (bill.paymentMethod === 'credit' && bill.customerId !== 'c1') {
            const customers = this.load('customers');
            const idx = customers.findIndex(c => c.id === bill.customerId);
            if(idx > -1) {
                customers[idx].balance += bill.total;
                this.save('customers', customers);
            }
        }

        // Push to cloud if available
        if (typeof db !== 'undefined' && db) {
            CloudSync.uploadBill(bill);
        }
    },
    getNextBillNo: function() {
        return this.load('billNo') || 1001;
    }
};

const CloudSync = {
    init: function() {
        if (typeof db === 'undefined' || !db) return;
        
        console.log("Initializing Firestore Real-time Sync...");
        
        // Sync Products
        db.collection('products').onSnapshot(snapshot => {
            if (snapshot.empty) {
                this.seedData('products', dummyData.products);
                return;
            }
            const products = [];
            snapshot.forEach(doc => products.push({id: doc.id, ...doc.data()}));
            LocalDB.save('products', products);
            if (typeof app !== 'undefined') app.refresh();
        });

        // Sync Customers
        db.collection('customers').onSnapshot(snapshot => {
            if (snapshot.empty) {
                this.seedData('customers', dummyData.customers);
                return;
            }
            const customers = [];
            snapshot.forEach(doc => customers.push({id: doc.id, ...doc.data()}));
            LocalDB.save('customers', customers);
            if (typeof app !== 'undefined') app.refresh();
        });

        // Sync Bills (pull recent)
        db.collection('bills').orderBy('billNo', 'desc').limit(50).onSnapshot(snapshot => {
            if (snapshot.empty) return;
            const bills = [];
            snapshot.forEach(doc => bills.push({id: doc.id, ...doc.data()}));
            LocalDB.save('bills', bills);
            
            const maxBillNo = Math.max(...bills.map(b => b.billNo));
            if (maxBillNo >= (LocalDB.load('billNo') || 0)) {
                LocalDB.save('billNo', maxBillNo + 1);
            }
            
            if (typeof app !== 'undefined') app.refresh();
        });
    },

    seedData: function(collection, dataArray) {
        const batch = db.batch();
        dataArray.forEach(item => {
            const ref = db.collection(collection).doc(item.id);
            batch.set(ref, item);
        });
        batch.commit().then(() => console.log(collection + " seeded"));
    },

    uploadBill: function(bill) {
        // Upload bill to firestore
        db.collection('bills').add(bill).then(() => {
            // Update customer balance in cloud if credit
            if (bill.paymentMethod === 'credit' && bill.customerId !== 'c1') {
                const custRef = db.collection('customers').doc(bill.customerId);
                db.runTransaction(transaction => {
                    return transaction.get(custRef).then(doc => {
                        if (doc.exists) {
                            const newBalance = (doc.data().balance || 0) + bill.total;
                            transaction.update(custRef, { balance: newBalance });
                        }
                    });
                });
            }
        }).catch(err => console.error("Cloud Sync Error: ", err));
    }
};

// Initialize DB on load
LocalDB.init();

// Wait for Firebase to initialize before starting cloud sync
setTimeout(() => {
    CloudSync.init();
}, 500);
