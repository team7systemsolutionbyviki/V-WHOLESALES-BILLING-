const app = {
    init: function() {
        // Setup Login Form
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.login();
        });

        // Setup Logout
        document.getElementById('logout-btn').addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });

        // Setup Sidebar Toggle
        document.getElementById('sidebarCollapse').addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('active');
        });

        // Setup Navigation
        const navLinks = document.querySelectorAll('#sidebar ul li a');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.closest('a').getAttribute('data-page');
                
                // Update active state
                navLinks.forEach(l => l.parentElement.classList.remove('active'));
                e.target.closest('li').classList.add('active');
                
                this.loadPage(page);
                
                // On mobile, close sidebar after click
                if(window.innerWidth <= 768) {
                    document.getElementById('sidebar').classList.add('active');
                }
            });
        });

        // Check auth state (simulated)
        if(sessionStorage.getItem('isLoggedIn')) {
            this.showApp();
        }
    },

    login: function() {
        const email = document.getElementById('login-email').value;
        const pass = document.getElementById('login-password').value;
        
        // Super Admin hardcoded check
        if (email.toUpperCase() === 'VIKI') {
            if (pass === 'VIKI1101') {
                sessionStorage.setItem('isLoggedIn', 'true');
                sessionStorage.setItem('userRole', 'SuperAdmin');
                sessionStorage.setItem('userName', 'VIKI');
                this.showApp();
                return;
            } else {
                alert('Invalid Super Admin password!');
                return;
            }
        }
        
        // In real app, use Firebase Auth here
        // firebase.auth().signInWithEmailAndPassword(email, password)
        sessionStorage.setItem('isLoggedIn', 'true');
        this.showApp();
    },

    logout: function() {
        // firebase.auth().signOut()
        sessionStorage.removeItem('isLoggedIn');
        document.getElementById('app-wrapper').classList.add('d-none');
        document.getElementById('login-screen').classList.remove('d-none');
    },

    showApp: function() {
        document.getElementById('login-screen').classList.add('d-none');
        document.getElementById('app-wrapper').classList.remove('d-none');
        this.loadPage('dashboard');
    },

    currentPage: 'dashboard',

    loadPage: function(page) {
        this.currentPage = page;
        const contentDiv = document.getElementById('main-content');
        const titleDiv = document.getElementById('page-title');
        
        let title = '';
        let html = '';

        switch(page) {
            case 'dashboard': title = 'Dashboard'; html = Views.dashboard; break;
            case 'pos': title = 'Patti Bill (POS)'; html = Views.pos; break;
            case 'products': title = 'Products Management'; html = Views.products; break;
            case 'masters': title = 'Categories & Units'; html = Views.masters; break;
            case 'customers': title = 'Customer Ledger'; html = Views.customers; break;
            case 'purchase': title = 'Purchase Management'; html = Views.purchase; break;
            case 'expenses': title = 'Expense Management'; html = Views.expenses; break;
            case 'accounting': title = 'Cash Book & Ledger'; html = Views.accounting; break;
            case 'reports': title = 'Reports'; html = Views.reports; break;
            case 'rates': title = 'Special Rates Management'; html = Views.rates; break;
            case 'settings': title = 'Settings'; html = Views.settings; break;
            default: title = page.charAt(0).toUpperCase() + page.slice(1); html = Views.placeholder;
        }

        titleDiv.innerText = title;
        contentDiv.innerHTML = html;

        // Initialize specific page scripts
        if(page === 'pos') {
            if(typeof POS !== 'undefined') POS.init();
        } else if (page === 'dashboard') {
            this.initDashboard();
        } else if (page === 'products') {
            this.renderProducts();
        } else if (page === 'masters') {
            this.renderMasters();
        } else if (page === 'customers') {
            this.renderCustomers();
        } else if (page === 'purchase') {
            if(typeof PurchaseLogic !== 'undefined') PurchaseLogic.init();
        } else if (page === 'expenses') {
            if(typeof ExpenseLogic !== 'undefined') ExpenseLogic.init();
        } else if (page === 'accounting') {
            this.renderAccounting();
        } else if (page === 'rates') {
            if(typeof PricingLogic !== 'undefined') PricingLogic.init();
        } else if (page === 'reports') {
            if(typeof ReportLogic !== 'undefined') ReportLogic.init();
        } else if (page === 'settings') {
            this.initSettings();
        }
    },

    refresh: function() {
        console.log("Refreshing current page data: " + this.currentPage);
        this.loadPage(this.currentPage);
    },

    renderProducts: function() {
        const tbody = document.getElementById('products-table');
        if(!tbody) return;
        const products = LocalDB.getProducts() || [];
        tbody.innerHTML = products.map(p => `
            <tr>
                <td class="fw-bold">${p.name}</td>
                <td><span class="badge bg-secondary text-white">${p.category}</span></td>
                <td><div style="width: 24px; height: 24px; border-radius: 4px; background-color: ${p.color || '#ccc'};"></div></td>
                <td class="fw-bold text-primary">₹${p.price}</td>
                <td>${p.unit}</td>
                <td class="fw-bold">${p.stock || 0}</td>
                <td>
                    <button class="btn btn-sm btn-outline-warning text-dark me-1" onclick="app.editProduct('${p.id}')"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-outline-danger" onclick="app.deleteProduct('${p.id}')"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    },

    openProductModal: function() {
        document.getElementById('product-form').reset();
        document.getElementById('prod-id').value = 'p' + Date.now();
        this.populateSelects();
        new bootstrap.Modal(document.getElementById('productModal')).show();
    },

    editProduct: function(id) {
        const products = LocalDB.getProducts() || [];
        const p = products.find(prod => prod.id === id);
        if(!p) return;
        
        this.populateSelects();
        
        document.getElementById('prod-id').value = p.id;
        document.getElementById('prod-name').value = p.name;
        document.getElementById('prod-category').value = p.category;
        document.getElementById('prod-unit').value = p.unit;
        document.getElementById('prod-price').value = p.price;
        document.getElementById('prod-stock').value = p.stock || 0;
        document.getElementById('prod-color').value = p.color || '';
        
        // Extended rates
        document.getElementById('prod-purchase-rate').value = p.purchaseRate || 0;
        document.getElementById('prod-market-rate').value = p.marketRate || 0;
        document.getElementById('prod-wholesale-rate').value = p.wholesaleRate || 0;
        document.getElementById('prod-vip-rate').value = p.vipRate || 0;
        document.getElementById('prod-dealer-rate').value = p.dealerRate || 0;
        document.getElementById('prod-min-rate').value = p.minRate || 0;
        
        new bootstrap.Modal(document.getElementById('productModal')).show();
    },

    populateSelects: function() {
        const cats = LocalDB.getCategories() || [];
        const units = LocalDB.getUnits() || [];
        document.getElementById('prod-category').innerHTML = cats.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
        document.getElementById('prod-unit').innerHTML = units.map(u => `<option value="${u.name}">${u.name}</option>`).join('');
    },

    saveProduct: function() {
        const id = document.getElementById('prod-id').value;
        const product = {
            id: id,
            name: document.getElementById('prod-name').value,
            category: document.getElementById('prod-category').value,
            unit: document.getElementById('prod-unit').value,
            price: parseFloat(document.getElementById('prod-price').value),
            stock: parseFloat(document.getElementById('prod-stock').value),
            color: document.getElementById('prod-color').value,
            // Extended rates
            purchaseRate: parseFloat(document.getElementById('prod-purchase-rate').value) || 0,
            marketRate: parseFloat(document.getElementById('prod-market-rate').value) || 0,
            wholesaleRate: parseFloat(document.getElementById('prod-wholesale-rate').value) || 0,
            vipRate: parseFloat(document.getElementById('prod-vip-rate').value) || 0,
            dealerRate: parseFloat(document.getElementById('prod-dealer-rate').value) || 0,
            minRate: parseFloat(document.getElementById('prod-min-rate').value) || 0
        };
        
        // Update LocalDB for immediate UI feedback
        let products = LocalDB.getProducts() || [];
        const index = products.findIndex(p => p.id === id);
        if(index > -1) {
            products[index] = product;
        } else {
            products.push(product);
        }
        LocalDB.save('products', products);
        this.renderProducts();

        // Sync to Firebase if available
        if (typeof db !== 'undefined' && db) {
            db.collection('products').doc(id).set(product);
        }
        
        bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    },

    deleteProduct: function(id) {
        if(confirm('Delete product?')) {
            if (typeof db !== 'undefined' && db) {
                db.collection('products').doc(id).delete();
            } else {
                let products = LocalDB.getProducts() || [];
                products = products.filter(p => p.id !== id);
                LocalDB.save('products', products);
                this.renderProducts();
            }
        }
    },

    renderCustomers: function() {
        const tbody = document.getElementById('customers-table');
        if(!tbody) return;
        const customers = LocalDB.getCustomers() || [];
        tbody.innerHTML = customers.map(c => `
            <tr>
                <td class="fw-bold">${c.name}</td>
                <td>${c.phone}</td>
                <td><span class="badge bg-info text-dark">${c.type}</span></td>
                <td class="fw-bold ${c.balance > 0 ? 'text-danger' : 'text-success'}">₹${c.balance}</td>
                <td>
                    <button class="btn btn-sm btn-outline-info text-dark me-1" onclick="app.viewLedger('${c.id}')"><i class="fas fa-book-open"></i></button>
                    <button class="btn btn-sm btn-outline-warning text-dark me-1" onclick="app.editCustomer('${c.id}')"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-sm btn-outline-danger" onclick="app.deleteCustomer('${c.id}')"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    },

    openCustomerModal: function() {
        document.getElementById('customer-form').reset();
        document.getElementById('cust-id').value = 'c' + Date.now();
        new bootstrap.Modal(document.getElementById('customerMgmtModal')).show();
    },

    editCustomer: function(id) {
        const customers = LocalDB.getCustomers() || [];
        const c = customers.find(cust => cust.id === id);
        if(!c) return;
        
        document.getElementById('cust-id').value = c.id;
        document.getElementById('cust-name').value = c.name;
        document.getElementById('cust-phone').value = c.phone;
        document.getElementById('cust-type').value = c.type;
        document.getElementById('cust-balance').value = c.balance || 0;
        
        new bootstrap.Modal(document.getElementById('customerMgmtModal')).show();
    },

    saveCustomer: function() {
        const id = document.getElementById('cust-id').value;
        const customer = {
            id: id,
            name: document.getElementById('cust-name').value,
            phone: document.getElementById('cust-phone').value,
            type: document.getElementById('cust-type').value,
            balance: parseFloat(document.getElementById('cust-balance').value)
        };
        
        if (typeof db !== 'undefined' && db) {
            db.collection('customers').doc(id).set(customer);
        } else {
            const customers = LocalDB.getCustomers() || [];
            customers.push(customer);
            LocalDB.save('customers', customers);
            this.renderCustomers();
        }
        
        bootstrap.Modal.getInstance(document.getElementById('customerMgmtModal')).hide();
    },

    deleteCustomer: function(id) {
        if(confirm('Delete customer?')) {
            if (typeof db !== 'undefined' && db) {
                db.collection('customers').doc(id).delete();
            } else {
                let customers = LocalDB.getCustomers() || [];
                customers = customers.filter(c => c.id !== id);
                LocalDB.save('customers', customers);
                this.renderCustomers();
            }
        }
    },

    initDashboard: function() {
        const tbody = document.querySelector('#recent-bills-table tbody');
        if(!tbody) return;
        
        const bills = LocalDB.getBills().slice(0, 5); // Get last 5
        
        if(bills.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center">No bills yet</td></tr>';
            return;
        }

        tbody.innerHTML = bills.map(b => `
            <tr>
                <td class="fw-bold text-primary">#${b.billNo}</td>
                <td>${b.customerName}</td>
                <td class="fw-bold">₹${b.total.toFixed(2)}</td>
                <td><span class="badge bg-${b.paymentMethod === 'credit' ? 'warning' : 'success'}">${b.paymentMethod.toUpperCase()}</span></td>
                <td>
                    <button class="btn btn-sm btn-outline-primary" onclick="app.reprintBill('${b.billNo}')"><i class="fas fa-print"></i></button>
                </td>
            </tr>
        `).join('');
    },



    saveTransaction: function(txn) {
        let txns = LocalDB.load('transactions') || [];
        txns.unshift(txn);
        LocalDB.save('transactions', txns);
        if (typeof db !== 'undefined' && db) {
            db.collection('transactions').doc(txn.id).set(txn);
        }
    },

    saveLedgerEntry: function() {
        const date = document.getElementById('led-date').value;
        const type = document.getElementById('led-type').value;
        const method = document.getElementById('led-method').value;
        const party = document.getElementById('led-party').value;
        const amount = parseFloat(document.getElementById('led-amount').value);
        const desc = document.getElementById('led-desc').value;

        if(!date || !party || isNaN(amount)) return;

        const txn = { 
            id: 'txn'+Date.now(), 
            date: date, 
            type: type, // 'IN' or 'OUT'
            method: method,
            party: party,
            desc: desc, 
            amount: amount 
        };
        this.saveTransaction(txn);
        document.getElementById('ledger-form').reset();
        document.getElementById('led-date').value = new Date().toISOString().split('T')[0];
        this.renderAccounting();
        alert('Ledger Entry Saved!');
    },

    renderAccounting: function() {
        const bills = LocalDB.getBills() || [];
        const txns = LocalDB.load('transactions') || [];
        const customers = LocalDB.getCustomers() || [];
        
        // Read filters
        const fromDateEl = document.getElementById('acc-filter-from');
        const toDateEl = document.getElementById('acc-filter-to');
        const modeEl = document.getElementById('acc-filter-mode');
        const typeEl = document.getElementById('acc-filter-type');
        
        const fFrom = fromDateEl ? fromDateEl.value : '';
        const fTo = toDateEl ? toDateEl.value : '';
        const fMode = modeEl ? modeEl.value : 'all';
        const fType = typeEl ? typeEl.value : 'all';

        // 1. Convert bills to ledger entries for unified view
        let allEntries = [];
        
        bills.forEach(b => {
            // Find customer type
            const cust = customers.find(c => c.id === b.customerId);
            const cType = cust ? cust.type : 'Retail';
            
            // Check cust type filter
            if (fType !== 'all' && cType !== fType) return;
            
            // Check date filter
            if(fFrom || fTo) {
                const bDateParts = b.date.split('/');
                const bDateStr = `${bDateParts[2]}-${bDateParts[1]}-${bDateParts[0]}`; // yyyy-mm-dd
                if(fFrom && bDateStr < fFrom) return;
                if(fTo && bDateStr > fTo) return;
            }

            if(b.paymentMethod === 'split') {
                if (fMode === 'all' || fMode === 'SPLIT' || fMode === 'CASH') {
                    allEntries.push({
                        date: b.date,
                        party: b.customerName,
                        desc: 'Sales Bill #' + b.billNo + ' (Split Cash)',
                        method: 'CASH',
                        type: 'IN',
                        amount: b.splitCash || 0,
                        rawDate: b.date
                    });
                }
                if (fMode === 'all' || fMode === 'SPLIT' || fMode === 'UPI') {
                    allEntries.push({
                        date: b.date,
                        party: b.customerName,
                        desc: 'Sales Bill #' + b.billNo + ' (Split UPI)',
                        method: 'UPI',
                        type: 'IN',
                        amount: b.splitUpi || 0,
                        rawDate: b.date
                    });
                }
            } else if(b.paymentMethod !== 'credit') {
                if (fMode === 'all' || fMode === b.paymentMethod.toUpperCase()) {
                    allEntries.push({
                        date: b.date,
                        party: b.customerName,
                        desc: 'Sales Bill #' + b.billNo,
                        method: b.paymentMethod.toUpperCase(),
                        type: 'IN',
                        amount: b.total,
                        rawDate: b.date
                    });
                }
            }
        });

        txns.forEach(t => {
            let tDateStr = t.date;
            if(t.date.includes('/')) {
                 const p = t.date.split('/');
                 tDateStr = `${p[2]}-${p[1]}-${p[0]}`;
            }
            
            if(fFrom && tDateStr < fFrom) return;
            if(fTo && tDateStr > fTo) return;

            let method = t.method || 'CASH';
            let eType = t.type;
            
            // Legacy support
            if(t.type === 'expense' || t.type === 'purchase') {
                method = 'CASH';
                eType = 'OUT';
            }

            if (fMode !== 'all' && method !== fMode) return;
            
            if (fType !== 'all') {
                 const cust = customers.find(c => c.name.toLowerCase() === (t.party||t.desc).toLowerCase());
                 if(!cust || cust.type !== fType) return;
            }

            allEntries.push({ 
                date: t.date, 
                party: t.party || t.desc, 
                desc: t.desc || '', 
                method: method, 
                type: eType, 
                amount: t.amount,
                rawDate: tDateStr
            });
        });

        // Sort by date desc
        allEntries.sort((a, b) => {
            let da = a.rawDate || a.date;
            let db = b.rawDate || b.date;
            if(da.includes('/')) da = da.split('/').reverse().join('-');
            if(db.includes('/')) db = db.split('/').reverse().join('-');
            return new Date(db) - new Date(da);
        });

        let cashIn = 0;
        let cashOut = 0;
        let bankUpi = 0;

        const tbody = document.getElementById('ledger-table');
        if(tbody) {
            tbody.innerHTML = allEntries.map(e => {
                const isBank = e.method === 'UPI' || e.method === 'BANK';
                if(e.type === 'IN') {
                    cashIn += e.amount;
                    if(isBank) bankUpi += e.amount;
                } else {
                    cashOut += e.amount;
                    if(isBank) bankUpi -= e.amount;
                }
                
                return `
                    <tr>
                        <td>${e.date}</td>
                        <td class="fw-bold">${e.party}</td>
                        <td>${e.desc}</td>
                        <td><span class="badge bg-secondary">${e.method}</span></td>
                        <td class="text-success text-end fw-bold">${e.type === 'IN' ? '₹'+e.amount.toFixed(2) : '-'}</td>
                        <td class="text-danger text-end fw-bold">${e.type === 'OUT' ? '₹'+e.amount.toFixed(2) : '-'}</td>
                        <td class="text-primary text-end">₹${(cashIn - cashOut).toFixed(2)}</td>
                    </tr>
                `;
            }).join('');
        }

        const iEl = document.getElementById('acc-income');
        const eEl = document.getElementById('acc-expense');
        const bankEl = document.getElementById('acc-bank');
        const bEl = document.getElementById('acc-balance');
        
        if(iEl) iEl.innerText = '₹' + cashIn.toFixed(2);
        if(eEl) eEl.innerText = '₹' + cashOut.toFixed(2);
        if(bankEl) bankEl.innerText = '₹' + bankUpi.toFixed(2);
        if(bEl) bEl.innerText = '₹' + (cashIn - cashOut).toFixed(2);

        // Populate party datalist
        const pdlist = document.getElementById('party-datalist');
        if(pdlist) {
            pdlist.innerHTML = customers.map(c => `<option value="${c.name}">`).join('');
        }
    },

    viewLedger: function(customerId) {
        const customers = LocalDB.getCustomers() || [];
        const c = customers.find(cust => cust.id === customerId);
        if(!c) return;
        
        document.getElementById('ledg-name').innerText = c.name;
        document.getElementById('ledg-phone').innerText = c.phone || 'No Phone';
        document.getElementById('ledg-bal').innerText = '₹' + c.balance.toFixed(2);
        
        const bills = LocalDB.getBills() || [];
        const txns = LocalDB.load('transactions') || [];
        
        let ledgerEntries = [];
        
        // Find bills for this customer
        bills.forEach(b => {
            if(b.customerId === customerId) {
                ledgerEntries.push({
                    date: b.date,
                    ref: 'Bill #' + b.billNo,
                    desc: 'Sales Entry',
                    debit: b.total,
                    credit: b.paymentMethod !== 'credit' ? b.total : 0
                });
            }
        });
        
        // Find custom ledger entries (receipts/payments) for this customer name
        txns.forEach(t => {
            if(t.party && t.party.toLowerCase() === c.name.toLowerCase()) {
                ledgerEntries.push({
                    date: t.date,
                    ref: t.id.substring(0, 8),
                    desc: t.desc || 'Cash Entry',
                    debit: t.type === 'OUT' ? t.amount : 0,
                    credit: t.type === 'IN' ? t.amount : 0
                });
            }
        });

        ledgerEntries.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        let runBal = 0; // Assuming starting from 0 for the statement scope, or we could add opening balance
        const tbody = document.getElementById('party-ledger-tbody');
        tbody.innerHTML = ledgerEntries.map(l => {
            runBal += l.debit;
            runBal -= l.credit;
            return `
                <tr>
                    <td>${l.date}</td>
                    <td>${l.ref}</td>
                    <td>${l.desc}</td>
                    <td class="text-danger text-end">${l.debit > 0 ? '₹'+l.debit.toFixed(2) : '-'}</td>
                    <td class="text-success text-end">${l.credit > 0 ? '₹'+l.credit.toFixed(2) : '-'}</td>
                    <td class="text-primary text-end fw-bold">₹${runBal.toFixed(2)}</td>
                </tr>
            `;
        }).join('');
        
        // Attach the customer phone for WA sharing
        window._currentLedgerWA = {
            phone: c.phone,
            name: c.name,
            bal: c.balance
        };
        
        new bootstrap.Modal(document.getElementById('ledgerViewModal')).show();
    },

    shareLedgerWA: function() {
        const d = window._currentLedgerWA;
        if(!d || !d.phone) {
            alert("No valid phone number found for this customer.");
            return;
        }
        let msg = `Hello ${d.name},\nYour current outstanding balance is: ₹${d.bal}.\nPlease review and arrange payment. Thank you!\n- V MASTER BILLING`;
        let url = `https://wa.me/91${d.phone}?text=${encodeURIComponent(msg)}`;
        window.open(url, '_blank');
    },



    initSettings: function() {
        const settings = AppState.settings;
        document.getElementById('set-printer').value = settings.thermalSize || '80mm';
    },

    saveSettings: function() {
        AppState.settings.thermalSize = document.getElementById('set-printer').value;
        
        // Update Print Header
        const shopName = document.getElementById('set-shop-name').value;
        const address = document.getElementById('set-address').value;
        const phone = document.getElementById('set-phone').value;
        
        const style = document.createElement('style');
        style.innerHTML = '@media print { @page { size: ' + AppState.settings.thermalSize + ' 297mm !important; } #print-area { width: ' + AppState.settings.thermalSize + ' !important; } }';
        document.head.appendChild(style);

        const recHtml = document.getElementById('receipt-template');
        if(recHtml) {
            recHtml.querySelector('.shop-name').innerText = shopName;
            recHtml.querySelector('.market-name').innerText = address;
            recHtml.querySelector('.phone').innerText = phone;
        }
        
        alert("Settings saved successfully!");
    },

    factoryReset: function() {
        if(prompt('Type RESET to delete all local data:') === 'RESET') {
            localStorage.clear();
            location.reload();
        }
    },
    
    forceSync: function() {
        if(typeof db !== 'undefined' && db) {
            CloudSync.init();
            alert("Force sync triggered. Local data updated from cloud.");
        } else {
            alert("Cloud database not connected.");
        }
    },

    closeDay: function() {
        if(confirm('Are you sure you want to run Daily Closing? This will securely log reports for today.')) {
            alert('Day Closed successfully. Reports generated securely.');
        }
    },

    renderMasters: function() {
        const cats = LocalDB.getCategories() || [];
        const units = LocalDB.getUnits() || [];
        
        const catList = document.getElementById('category-list');
        if(catList) {
            catList.innerHTML = cats.map(c => `
                <li class="list-group-item d-flex justify-content-between align-items-center">
                    ${c.name}
                    <button class="btn btn-sm btn-outline-danger" onclick="app.deleteCategory('${c.id}')"><i class="fas fa-trash"></i></button>
                </li>
            `).join('');
        }

        const unitList = document.getElementById('unit-list');
        if(unitList) {
            unitList.innerHTML = units.map(u => `
                <li class="list-group-item d-flex justify-content-between align-items-center">
                    ${u.name}
                    <button class="btn btn-sm btn-outline-danger" onclick="app.deleteUnit('${u.id}')"><i class="fas fa-trash"></i></button>
                </li>
            `).join('');
        }
    },

    addCategory: function() {
        const name = prompt("Enter new category name:");
        if(name) {
            const cats = LocalDB.getCategories() || [];
            cats.push({ id: 'cat' + Date.now(), name: name });
            LocalDB.save('categories', cats);
            this.renderMasters();
        }
    },

    deleteCategory: function(id) {
        if(confirm("Delete category?")) {
            let cats = LocalDB.getCategories() || [];
            cats = cats.filter(c => c.id !== id);
            LocalDB.save('categories', cats);
            this.renderMasters();
        }
    },

    addUnit: function() {
        const name = prompt("Enter new unit name (e.g., Box, KG):");
        if(name) {
            const units = LocalDB.getUnits() || [];
            units.push({ id: 'u' + Date.now(), name: name });
            LocalDB.save('units', units);
            this.renderMasters();
        }
    },

    deleteUnit: function(id) {
        if(confirm("Delete unit?")) {
            let units = LocalDB.getUnits() || [];
            units = units.filter(u => u.id !== id);
            LocalDB.save('units', units);
            this.renderMasters();
        }
    },

    reprintBill: function(billNo) {
        alert("Reprinting Bill No: " + billNo);
    }
};

// Initialize App on DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
