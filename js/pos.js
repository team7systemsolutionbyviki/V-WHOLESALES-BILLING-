const POS = {
    cart: [],
    billNo: 1001,
    paymentMethod: 'cash',
    
    init: function() {
        this.billNo = LocalDB.getNextBillNo();
        document.getElementById('pos-bill-no').innerText = this.billNo;
        document.getElementById('pos-date').innerText = new Date().toLocaleDateString('en-GB');
        
        this.loadProducts();
        this.loadCustomers();
        this.populateCategoryFilter();
        this.setupEventListeners();
        this.updateCartUI();
        this.updateHeldCount();
    },

    populateCategoryFilter: function() {
        const filter = document.getElementById('pos-category-filter');
        if(!filter) return;
        const cats = LocalDB.getCategories() || [];
        filter.innerHTML = '<option value="all">All Categories</option>' + cats.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
    },

    setupEventListeners: function() {
        // Search Product
        const pSearch = document.getElementById('pos-product-search');
        if(pSearch) {
            pSearch.addEventListener('input', (e) => {
                this.loadProducts(e.target.value);
            });
        }

        // Category Filter
        const pFilter = document.getElementById('pos-category-filter');
        if(pFilter) {
            pFilter.addEventListener('change', (e) => {
                this.loadProducts('', e.target.value);
            });
        }

        // Charges change
        const chargesInput = document.getElementById('pos-charges');
        if(chargesInput) {
            chargesInput.addEventListener('input', () => {
                this.calculateTotals();
            });
        }

        // Discount change
        const discountInput = document.getElementById('pos-discount');
        if(discountInput) {
            discountInput.addEventListener('input', () => {
                this.calculateTotals();
            });
        }

        // Customer Smart Search
        const cSearch = document.getElementById('pos-customer-search');
        if(cSearch) {
            cSearch.addEventListener('input', (e) => {
                const name = e.target.value;
                const customers = LocalDB.getCustomers();
                const found = customers.find(c => c.name.toLowerCase() === name.toLowerCase());
                if(found) {
                    document.getElementById('pos-customer-id').value = found.id;
                    this.updateCartPrices(); // RECALCULATE PRICES FOR NEW CUSTOMER
                } else {
                    document.getElementById('pos-customer-id').value = 'c1'; // Default to walk-in
                }
            });
        }

        // Keyboard shortcuts
        document.addEventListener('keydown', this.handleHotkeys.bind(this));
    },

    handleHotkeys: function(e) {
        if(document.getElementById('pos-layout')) {
            // F1: Search Product
            if(e.key === 'F1') { e.preventDefault(); document.getElementById('pos-product-search').focus(); }
            // F2: Select Customer
            if(e.key === 'F2') { e.preventDefault(); document.getElementById('pos-customer-search').focus(); }
            // F8: Pay & Print
            if(e.key === 'F8') { e.preventDefault(); this.payAndPrint(); }
        }
    },

    loadProducts: function(searchTerm = '', category = 'all') {
        const grid = document.getElementById('pos-product-grid');
        if(!grid) return;
        
        let products = LocalDB.getProducts();
        
        if(searchTerm) {
            products = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }
        
        if(category !== 'all') {
            products = products.filter(p => p.category === category);
        }

        const colors = [
            {bg: '#4e73df', text: '#fff'}, // Primary Blue
            {bg: '#1cc88a', text: '#fff'}, // Success Green
            {bg: '#36b9cc', text: '#fff'}, // Info Cyan
            {bg: '#f6c23e', text: '#000'}, // Warning Yellow
            {bg: '#e74a3b', text: '#fff'}, // Danger Red
            {bg: '#6f42c1', text: '#fff'}, // Purple
            {bg: '#fd7e14', text: '#fff'}, // Orange
            {bg: '#20c997', text: '#fff'}, // Teal
            {bg: '#d63384', text: '#fff'}, // Pink
            {bg: '#5a5c69', text: '#fff'}  // Gray
        ];

        const getCol = (cat) => {
            if(!cat) return colors[0];
            let hash = 0;
            for (let i = 0; i < cat.length; i++) hash = cat.charCodeAt(i) + ((hash << 5) - hash);
            return colors[Math.abs(hash) % colors.length];
        };

        grid.innerHTML = products.map(p => {
            const autoCol = getCol(p.category);
            const displayBg = p.color || autoCol.bg;
            const displayText = p.color ? '#fff' : autoCol.text;
            
            return `
                <div class="col-6 col-md-4 col-lg-3">
                    <div class="card h-100 pos-product-card border-0 shadow-sm" 
                         style="background-color: ${displayBg}; color: ${displayText}; transition: transform 0.2s;"
                         onclick="POS.addToCart('${p.id}')">
                        <div class="card-body text-center p-2 d-flex flex-column justify-content-between">
                            <div>
                                <div class="text-uppercase fw-bold opacity-75 mb-1" style="font-size: 9px; letter-spacing: 0.5px;">${p.category || 'General'}</div>
                                <h6 class="fw-bold mb-1" style="font-size: 0.95rem; line-height: 1.2; height: 2.4em; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${p.name}</h6>
                            </div>
                            <div class="d-flex justify-content-between align-items-center mt-2">
                                <span class="badge bg-white bg-opacity-25 text-white border border-white border-opacity-25" style="font-size: 10px;">${p.unit}</span>
                                <h5 class="fw-bold mb-0" style="font-size: 1.1rem;">₹${p.price}</h5>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    },

    loadCustomers: function() {
        const datalist = document.getElementById('customer-datalist');
        const listGroup = document.getElementById('customer-list');
        const customers = LocalDB.getCustomers() || [];
        
        if(datalist) {
            datalist.innerHTML = customers.map(c => `<option value="${c.name}">`).join('');
        }
        
        if(listGroup) {
            listGroup.innerHTML = customers.map(c => `
                <button type="button" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center" onclick="POS.selectCustomer('${c.id}', '${c.name}')">
                    <div>
                        <div class="fw-bold">${c.name}</div>
                        <small class="text-muted">${c.phone || 'No Mobile'}</small>
                    </div>
                    <span class="badge bg-info">${c.type}</span>
                </button>
            `).join('');
        }
    },

    filterCustomerList: function(term) {
        const listGroup = document.getElementById('customer-list');
        const customers = LocalDB.getCustomers() || [];
        const filtered = customers.filter(c => 
            c.name.toLowerCase().includes(term.toLowerCase()) || 
            (c.phone && c.phone.includes(term))
        );
        
        if(listGroup) {
            listGroup.innerHTML = filtered.map(c => `
                <button type="button" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center" onclick="POS.selectCustomer('${c.id}', '${c.name}')">
                    <div>
                        <div class="fw-bold">${c.name}</div>
                        <small class="text-muted">${c.phone || 'No Mobile'}</small>
                    </div>
                    <span class="badge bg-info">${c.type}</span>
                </button>
            `).join('');
        }
    },

    selectCustomer: function(id, name) {
        document.getElementById('pos-customer-id').value = id;
        document.getElementById('pos-customer-search').value = name;
        this.updateCartPrices(); // RECALCULATE PRICES FOR NEW CUSTOMER
        const modal = bootstrap.Modal.getInstance(document.getElementById('customerModal'));
        if(modal) modal.hide();
    },

    updateCartPrices: function() {
        const custId = document.getElementById('pos-customer-id').value;
        this.cart.forEach(item => {
            item.price = PricingLogic.getBestRate(custId, item.id);
            item.total = item.qty * item.price;
        });
        this.updateCartUI();
    },

    quickAddCustomer: function() {
        const name = document.getElementById('quick-cust-name').value;
        const mobile = document.getElementById('quick-cust-mobile').value;
        const type = document.getElementById('quick-cust-type').value;

        if(!name || !mobile) {
            alert("Name and Mobile are required!");
            return;
        }

        const newCust = {
            id: 'c' + Date.now(),
            name: name,
            phone: mobile,
            type: type,
            balance: 0
        };

        const customers = LocalDB.getCustomers() || [];
        customers.push(newCust);
        LocalDB.save('customers', customers);

        if(typeof db !== 'undefined' && db) {
            db.collection('customers').doc(newCust.id).set(newCust);
        }

        // Auto select the new customer
        this.selectCustomer(newCust.id, newCust.name);
        this.loadCustomers(); // Update lists

        // Reset form
        document.getElementById('quick-cust-name').value = '';
        document.getElementById('quick-cust-mobile').value = '';
        
        alert("New Customer Added & Selected!");
    },

    addToCart: function(productId) {
        const product = LocalDB.getProducts().find(p => p.id === productId);
        if(!product) return;

        const custId = document.getElementById('pos-customer-id').value;
        const bestRate = PricingLogic.getBestRate(custId, productId);

        const existing = this.cart.find(i => i.id === productId);
        if(existing) {
            existing.qty += 1;
            existing.total = existing.qty * existing.price;
        } else {
            this.cart.push({
                id: product.id,
                name: product.name,
                price: bestRate,
                qty: 1,
                unit: product.unit,
                total: bestRate
            });
        }
        
        this.updateCartUI();
    },

    updateItem: function(index, field, value) {
        const val = parseFloat(value);
        if(isNaN(val) || val < 0) return;

        if(field === 'qty') {
            this.cart[index].qty = val;
        } else if(field === 'price') {
            this.cart[index].price = val;
        }
        
        this.cart[index].total = this.cart[index].qty * this.cart[index].price;
        this.calculateTotals();
    },

    removeItem: function(index) {
        this.cart.splice(index, 1);
        this.updateCartUI();
    },

    clearCart: function() {
        if(confirm('Clear current bill?')) {
            this.cart = [];
            document.getElementById('pos-customer-id').value = 'c1';
            document.getElementById('pos-customer-search').value = '';
            document.getElementById('pos-charges').value = 0;
            document.getElementById('pos-discount').value = 0;
            this.updateCartUI();
        }
    },

    holdBill: function() {
        if(this.cart.length === 0) {
            alert("Nothing to hold!");
            return;
        }

        const heldData = {
            id: 'h' + Date.now(),
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            customerId: document.getElementById('pos-customer-id').value,
            customerName: document.getElementById('pos-customer-search').value || 'Walk-in',
            items: [...this.cart],
            charges: parseFloat(document.getElementById('pos-charges').value) || 0,
            discount: parseFloat(document.getElementById('pos-discount').value) || 0,
            total: (this.cart.reduce((sum, item) => sum + item.total, 0) + (parseFloat(document.getElementById('pos-charges').value) || 0)) - (parseFloat(document.getElementById('pos-discount').value) || 0)
        };

        let heldBills = LocalDB.load('held_bills') || [];
        heldBills.push(heldData);
        LocalDB.save('held_bills', heldBills);

        this.cart = [];
        document.getElementById('pos-charges').value = 0;
        document.getElementById('pos-discount').value = 0;
        document.getElementById('pos-customer-id').value = 'c1';
        document.getElementById('pos-customer-search').value = '';
        
        this.updateCartUI();
        this.updateHeldCount();
        alert("Bill placed on hold!");
    },

    showHeldBills: function() {
        const heldBills = LocalDB.load('held_bills') || [];
        const list = document.getElementById('held-bills-list');
        if(!list) return;

        if(heldBills.length === 0) {
            list.innerHTML = '<li class="list-group-item text-center py-4 text-muted">No held bills found.</li>';
        } else {
            list.innerHTML = heldBills.map((b, index) => `
                <li class="list-group-item d-flex justify-content-between align-items-center py-3">
                    <div>
                        <div class="fw-bold">${b.customerName}</div>
                        <small class="text-muted">${b.time} | ${b.items.length} items | ₹${b.total.toFixed(2)}</small>
                    </div>
                    <div>
                        <button class="btn btn-sm btn-primary me-1" onclick="POS.recallBill(${index})"><i class="fas fa-play"></i> Resume</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="POS.deleteHeldBill(${index})"><i class="fas fa-times"></i></button>
                    </div>
                </li>
            `).join('');
        }

        new bootstrap.Modal(document.getElementById('heldBillsModal')).show();
    },

    recallBill: function(index) {
        let heldBills = LocalDB.load('held_bills') || [];
        const bill = heldBills[index];
        if(!bill) return;

        // Restore to current session
        this.cart = bill.items;
        document.getElementById('pos-customer-id').value = bill.customerId;
        document.getElementById('pos-customer-search').value = bill.customerName;
        document.getElementById('pos-charges').value = bill.charges;
        document.getElementById('pos-discount').value = bill.discount;

        // Remove from held list
        heldBills.splice(index, 1);
        LocalDB.save('held_bills', heldBills);

        this.updateCartUI();
        this.updateHeldCount();
        bootstrap.Modal.getInstance(document.getElementById('heldBillsModal')).hide();
    },

    deleteHeldBill: function(index) {
        if(confirm("Discard this held bill?")) {
            let heldBills = LocalDB.load('held_bills') || [];
            heldBills.splice(index, 1);
            LocalDB.save('held_bills', heldBills);
            this.showHeldBills();
            this.updateHeldCount();
        }
    },

    updateHeldCount: function() {
        const heldBills = LocalDB.load('held_bills') || [];
        const el = document.getElementById('held-count');
        if(el) el.innerText = heldBills.length;
    },

    updateCartUI: function() {
        const tbody = document.getElementById('pos-cart-items');
        if(!tbody) return;

        if(this.cart.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">Cart is empty</td></tr>';
            this.calculateTotals();
            return;
        }

        tbody.innerHTML = this.cart.map((item, index) => `
            <tr>
                <td class="fw-bold align-middle">${item.name} <br><small class="text-muted fw-normal">${item.unit}</small></td>
                <td><input type="number" class="form-control form-control-sm text-center" value="${item.qty}" min="0.1" step="0.1" onchange="POS.updateItem(${index}, 'qty', this.value)"></td>
                <td><input type="number" class="form-control form-control-sm text-end" value="${item.price}" min="0" onchange="POS.updateItem(${index}, 'price', this.value)"></td>
                <td class="text-end fw-bold align-middle">₹${item.total.toFixed(2)}</td>
                <td class="text-end"><button class="btn btn-sm btn-outline-danger" onclick="POS.removeItem(${index})"><i class="fas fa-times"></i></button></td>
            </tr>
        `).join('');

        this.calculateTotals();
    },

    calculateTotals: function() {
        const subtotal = this.cart.reduce((sum, item) => sum + item.total, 0);
        const charges = parseFloat(document.getElementById('pos-charges')?.value || 0);
        const discount = parseFloat(document.getElementById('pos-discount')?.value || 0);
        const total = (subtotal + charges) - discount;

        const subEl = document.getElementById('pos-subtotal');
        const totEl = document.getElementById('pos-total');
        const ptotEl = document.getElementById('payment-amount-display');
        
        if(subEl) subEl.innerText = '₹' + subtotal.toFixed(2);
        if(totEl) totEl.innerText = '₹' + total.toFixed(2);
        if(ptotEl) ptotEl.innerText = '₹' + total.toFixed(2);
    },

    payAndPrint: function() {
        if(this.cart.length === 0) {
            alert("Cart is empty!");
            return;
        }
        const modal = new bootstrap.Modal(document.getElementById('paymentModal'));
        modal.show();
    },

    setPaymentMethod: function(method) {
        this.paymentMethod = method;
        const buttons = document.querySelectorAll('#paymentModal .btn-outline-primary, #paymentModal .btn-outline-warning');
        buttons.forEach(b => b.classList.remove('active'));
        event.currentTarget.classList.add('active');
        
        const splitInputs = document.getElementById('split-payment-inputs');
        if(method === 'split') {
            splitInputs.classList.remove('d-none');
            // Auto calculate split assuming half initially
            const subtotal = this.cart.reduce((sum, item) => sum + item.total, 0);
            const charges = parseFloat(document.getElementById('pos-charges').value || 0);
            const total = subtotal + charges;
            document.getElementById('split-cash').value = (total / 2).toFixed(2);
            document.getElementById('split-upi').value = (total / 2).toFixed(2);
        } else {
            if(splitInputs) splitInputs.classList.add('d-none');
        }

        // Force customer selection if Credit is selected
        if(method === 'credit') {
            const customerId = document.getElementById('pos-customer-id').value;
            if(customerId === 'c1') {
                alert("Credit Sale requires a registered customer! Please select or add a customer.");
                const cModal = new bootstrap.Modal(document.getElementById('customerModal'));
                cModal.show();
            }
        }
    },
    
    calcSplit: function(source) {
        const subtotal = this.cart.reduce((sum, item) => sum + item.total, 0);
        const charges = parseFloat(document.getElementById('pos-charges').value || 0);
        const total = subtotal + charges;
        
        const cashInput = document.getElementById('split-cash');
        const upiInput = document.getElementById('split-upi');
        
        let cash = parseFloat(cashInput.value) || 0;
        let upi = parseFloat(upiInput.value) || 0;
        
        if(source === 'cash') {
            upiInput.value = (total - cash).toFixed(2);
        } else if(source === 'upi') {
            cashInput.value = (total - upi).toFixed(2);
        }
    },

    finalizePrint: function() {
        // 1. Prepare Bill Data
        const customerId = document.getElementById('pos-customer-id').value;
        let customerName = document.getElementById('pos-customer-search').value || 'Walk-in Customer';
        
        // Final Validation for Credit Sales
        if(this.paymentMethod === 'credit' && customerId === 'c1') {
            alert("CANNOT COMPLETE CREDIT SALE: Please select a customer first!");
            const cModal = new bootstrap.Modal(document.getElementById('customerModal'));
            cModal.show();
            return;
        }

        const subtotal = this.cart.reduce((sum, item) => sum + item.total, 0);
        const charges = parseFloat(document.getElementById('pos-charges').value || 0);
        const total = subtotal + charges;

        let splitCash = 0;
        let splitUpi = 0;
        if(this.paymentMethod === 'split') {
            splitCash = parseFloat(document.getElementById('split-cash').value) || 0;
            splitUpi = parseFloat(document.getElementById('split-upi').value) || 0;
        }

        const bill = {
            billNo: this.billNo,
            date: new Date().toLocaleDateString('en-GB'),
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            customerId: customerId,
            customerName: customerName,
            items: [...this.cart],
            subtotal: subtotal,
            charges: charges,
            total: total,
            paymentMethod: this.paymentMethod,
            splitCash: splitCash,
            splitUpi: splitUpi
        };

        // 2. Save Bill
        LocalDB.addBill(bill);

        // 3. Inject Print Data
        document.getElementById('print-bill-no').innerText = bill.billNo;
        document.getElementById('print-date').innerText = bill.date;
        document.getElementById('print-time').innerText = bill.time;
        document.getElementById('print-customer').innerText = bill.customerName;
        
        const pItems = document.getElementById('print-items');
        pItems.innerHTML = bill.items.map(i => `
            <tr>
                <td class="text-start">${i.name}</td>
                <td class="text-center">${i.qty}${i.unit}</td>
                <td class="text-end">${i.price}</td>
                <td class="text-end">${i.total.toFixed(2)}</td>
            </tr>
        `).join('');
        
        document.getElementById('print-subtotal').innerText = '₹' + bill.subtotal.toFixed(2);
        document.getElementById('print-charges').innerText = '₹' + bill.charges.toFixed(2);
        document.getElementById('print-total').innerText = '₹' + bill.total.toFixed(2);
        document.getElementById('print-balance').innerText = bill.paymentMethod === 'credit' ? '₹' + bill.total.toFixed(2) : '₹0.00';

        // 4. Trigger Print
        const modal = bootstrap.Modal.getInstance(document.getElementById('paymentModal'));
        if(modal) modal.hide();
        
        window.print();

        // 5. Reset POS
        this.cart = [];
        this.billNo = LocalDB.getNextBillNo();
        document.getElementById('pos-bill-no').innerText = this.billNo;
        document.getElementById('pos-customer-id').value = 'c1';
        document.getElementById('pos-customer-search').value = '';
        document.getElementById('pos-charges').value = 0;
        this.updateCartUI();
    }
};
