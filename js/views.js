const Views = {
    dashboard: `
        <div class="row mb-4">
            <div class="col-md-3 mb-3">
                <div class="card dashboard-card bg-primary text-white h-100">
                    <div class="card-body d-flex align-items-center">
                        <div class="icon-box bg-white text-primary me-3">
                            <i class="fas fa-rupee-sign"></i>
                        </div>
                        <div>
                            <h6 class="mb-0 text-white-50">Today's Sales</h6>
                            <h3 class="mb-0 fw-bold">₹1,45,000</h3>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 mb-3">
                <div class="card dashboard-card bg-success text-white h-100">
                    <div class="card-body d-flex align-items-center">
                        <div class="icon-box bg-white text-success me-3">
                            <i class="fas fa-file-invoice"></i>
                        </div>
                        <div>
                            <h6 class="mb-0 text-white-50">Patti Bills</h6>
                            <h3 class="mb-0 fw-bold">142</h3>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 mb-3">
                <div class="card dashboard-card bg-warning text-dark h-100">
                    <div class="card-body d-flex align-items-center">
                        <div class="icon-box bg-white text-warning me-3">
                            <i class="fas fa-hand-holding-usd"></i>
                        </div>
                        <div>
                            <h6 class="mb-0 text-dark-50">Pending Amount</h6>
                            <h3 class="mb-0 fw-bold">₹45,200</h3>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 mb-3">
                <div class="card dashboard-card bg-info text-white h-100">
                    <div class="card-body d-flex align-items-center">
                        <div class="icon-box bg-white text-info me-3">
                            <i class="fas fa-truck"></i>
                        </div>
                        <div>
                            <h6 class="mb-0 text-white-50">Total Stock (KG)</h6>
                            <h3 class="mb-0 fw-bold">4,520</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="row">
            <div class="col-md-8">
                <div class="card border-0 shadow-sm mb-4">
                    <div class="card-header bg-white border-0 py-3">
                        <h5 class="mb-0 fw-bold text-dark">Recent Bills</h5>
                    </div>
                    <div class="card-body p-0">
                        <div class="table-responsive">
                            <table class="table table-hover align-middle mb-0" id="recent-bills-table">
                                <thead class="table-light">
                                    <tr>
                                        <th>Bill No</th>
                                        <th>Customer</th>
                                        <th>Amount</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- Populated by JS -->
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card border-0 shadow-sm mb-4">
                    <div class="card-header bg-white border-0 py-3">
                        <h5 class="mb-0 fw-bold text-dark">Top Products</h5>
                    </div>
                    <div class="card-body p-0">
                        <ul class="list-group list-group-flush">
                            <li class="list-group-item d-flex justify-content-between align-items-center p-3">
                                <div><i class="fas fa-circle text-danger me-2" style="font-size:10px"></i> Tomato (Local)</div>
                                <span class="badge bg-primary rounded-pill">1200 KG</span>
                            </li>
                            <li class="list-group-item d-flex justify-content-between align-items-center p-3">
                                <div><i class="fas fa-circle text-warning me-2" style="font-size:10px"></i> Onion (Nasik)</div>
                                <span class="badge bg-primary rounded-pill">850 KG</span>
                            </li>
                            <li class="list-group-item d-flex justify-content-between align-items-center p-3">
                                <div><i class="fas fa-circle text-success me-2" style="font-size:10px"></i> Potato (Agra)</div>
                                <span class="badge bg-primary rounded-pill">600 KG</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `,
    pos: `
        <div class="pos-layout">
            <!-- Left Side: POS Cart -->
            <div class="pos-cart">
                <div class="p-3 border-bottom bg-light">
                    <div class="d-flex justify-content-between align-items-center mb-2">
                        <h5 class="mb-0 fw-bold"><i class="fas fa-file-invoice"></i> Bill No: <span id="pos-bill-no" class="text-primary">1001</span></h5>
                        <div class="d-flex align-items-center gap-2">
                            <button class="btn btn-sm btn-outline-warning text-dark fw-bold" onclick="POS.showHeldBills()">
                                <i class="fas fa-hand-paper"></i> Held (<span id="held-count">0</span>)
                            </button>
                            <div class="badge bg-success" id="pos-date"></div>
                        </div>
                    </div>
                    <div class="input-group">
                        <span class="input-group-text bg-white border-end-0"><i class="fas fa-user text-muted"></i></span>
                        <input type="text" class="form-control border-start-0 ps-0" id="pos-customer-search" list="customer-datalist" placeholder="Walk-in Customer (F2 to select)">
                        <button class="btn btn-outline-secondary" type="button" data-bs-toggle="modal" data-bs-target="#customerModal"><i class="fas fa-plus"></i></button>
                    </div>
                    <datalist id="customer-datalist"></datalist>
                    <input type="hidden" id="pos-customer-id" value="c1">
                </div>

                <!-- Cart Table -->
                <div class="cart-table-wrapper">
                    <table class="table table-hover mb-0 cart-table">
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th width="20%">Qty</th>
                                <th width="20%">Rate</th>
                                <th width="20%" class="text-end">Total</th>
                                <th width="10%"></th>
                            </tr>
                        </thead>
                        <tbody id="pos-cart-items">
                            <!-- Items go here -->
                        </tbody>
                    </table>
                </div>

                <!-- Cart Totals -->
                <div class="cart-totals">
                    <div class="d-flex justify-content-between mb-1">
                        <span>Subtotal:</span>
                        <span id="pos-subtotal" class="fw-bold">₹0.00</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                        <span>Coolie/Charges:</span>
                        <input type="number" id="pos-charges" class="form-control form-control-sm w-25 bg-dark text-white border-secondary text-end" value="0">
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                        <span>Discount (₹):</span>
                        <input type="number" id="pos-discount" class="form-control form-control-sm w-25 bg-dark text-white border-secondary text-end" value="0">
                    </div>
                    <hr class="border-secondary my-2">
                    <div class="d-flex justify-content-between align-items-center">
                        <h4 class="mb-0">Total:</h4>
                        <h3 class="mb-0 fw-bold text-warning" id="pos-total">₹0.00</h3>
                    </div>
                </div>

                <!-- Cart Actions -->
                <div class="p-2 bg-light d-flex gap-2">
                    <button class="btn btn-danger flex-fill pos-action-btn" onclick="POS.clearCart()">
                        <i class="fas fa-trash mb-1 d-block"></i> Clear
                    </button>
                    <button class="btn btn-warning flex-fill pos-action-btn text-dark" onclick="POS.holdBill()">
                        <i class="fas fa-pause mb-1 d-block"></i> Hold
                    </button>
                    <button class="btn btn-success flex-fill pos-action-btn" onclick="POS.payAndPrint()" id="btn-pay-print">
                        <i class="fas fa-print mb-1 d-block"></i> Pay & Print
                    </button>
                </div>
            </div>

            <!-- Right Side: Products -->
            <div class="pos-products">
                <div class="row mb-3">
                    <div class="col-md-8">
                        <div class="input-group">
                            <span class="input-group-text bg-white"><i class="fas fa-search"></i></span>
                            <input type="text" id="pos-product-search" class="form-control form-control-lg" placeholder="Search product or scan barcode (F1)">
                        </div>
                    </div>
                    <div class="col-md-4">
                        <select class="form-select form-select-lg" id="pos-category-filter">
                            <option value="all">All Categories</option>
                        </select>
                    </div>
                </div>

                <div class="row g-3" id="pos-product-grid">
                    <!-- Products generated by JS -->
                </div>
            </div>
        </div>

        <!-- Add Customer Modal -->
        <div class="modal fade" id="customerModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Select / Add Customer</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-0">
                        <ul class="nav nav-tabs nav-fill" role="tablist">
                            <li class="nav-item">
                                <a class="nav-link active" data-bs-toggle="tab" href="#cust-existing">Search Existing</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link" data-bs-toggle="tab" href="#cust-new">Quick Add New</a>
                            </li>
                        </ul>
                        <div class="tab-content p-3">
                            <div class="tab-pane fade show active" id="cust-existing">
                                <input type="text" class="form-control mb-3" placeholder="Search customer..." oninput="POS.filterCustomerList(this.value)">
                                <div class="list-group overflow-auto" id="customer-list" style="max-height: 300px;">
                                    <!-- Populated by JS -->
                                </div>
                            </div>
                            <div class="tab-pane fade" id="cust-new">
                                <form onsubmit="event.preventDefault(); POS.quickAddCustomer();">
                                    <div class="mb-3">
                                        <label class="form-label small mb-1">Customer Name *</label>
                                        <input type="text" class="form-control" id="quick-cust-name" required>
                                    </div>
                                    <div class="mb-3">
                                        <label class="form-label small mb-1">Mobile Number *</label>
                                        <input type="tel" class="form-control" id="quick-cust-mobile" pattern="[0-9]{10}" required>
                                    </div>
                                    <div class="mb-3">
                                        <label class="form-label small mb-1">Type</label>
                                        <select class="form-select" id="quick-cust-type">
                                            <option value="Retail">Retail / Cash Sale</option>
                                            <option value="Credit">Credit Party / Monthly</option>
                                            <option value="Wholesale">Wholesale / Supplier</option>
                                        </select>
                                    </div>
                                    <button type="submit" class="btn btn-primary w-100">Save & Select Customer</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Payment Modal -->
        <div class="modal fade" id="paymentModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header bg-success text-white">
                        <h5 class="modal-title">Payment Settlement</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <h2 class="text-center mb-4 text-success" id="payment-amount-display">₹0.00</h2>
                        <div class="row mb-3">
                            <div class="col-6">
                                <button class="btn btn-outline-primary w-100 py-3 active" onclick="POS.setPaymentMethod('cash')"><i class="fas fa-money-bill-wave fa-2x mb-2 d-block"></i> Cash</button>
                            </div>
                            <div class="col-6">
                                <button class="btn btn-outline-primary w-100 py-3" onclick="POS.setPaymentMethod('upi')"><i class="fas fa-qrcode fa-2x mb-2 d-block"></i> UPI/QR</button>
                            </div>
                        </div>
                        <div class="row mb-3">
                            <div class="col-6">
                                <button class="btn btn-outline-primary w-100 py-3" onclick="POS.setPaymentMethod('split')"><i class="fas fa-adjust fa-2x mb-2 d-block"></i> Split (Cash+UPI)</button>
                            </div>
                            <div class="col-6">
                                <button class="btn btn-outline-warning w-100 py-3 text-dark" onclick="POS.setPaymentMethod('credit')"><i class="fas fa-book fa-2x mb-2 d-block"></i> Credit Account</button>
                            </div>
                        </div>
                        <div class="row mb-3 d-none" id="split-payment-inputs">
                            <div class="col-6">
                                <label class="form-label">Cash Amount</label>
                                <input type="number" class="form-control form-control-lg" id="split-cash" oninput="POS.calcSplit('cash')">
                            </div>
                            <div class="col-6">
                                <label class="form-label">UPI Amount</label>
                                <input type="number" class="form-control form-control-lg" id="split-upi" oninput="POS.calcSplit('upi')">
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-success px-4 fw-bold" onclick="POS.finalizePrint()">Confirm & Print</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Held Bills Modal -->
        <div class="modal fade" id="heldBillsModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content border-0 shadow">
                    <div class="modal-header bg-warning border-0">
                        <h5 class="modal-title fw-bold text-dark"><i class="fas fa-hand-paper me-2"></i> Held Bills (Paused Transactions)</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-0">
                        <ul class="list-group list-group-flush" id="held-bills-list">
                            <!-- Populated by JS -->
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `,
    products: `
        <div class="card border-0 shadow-sm mb-4">
            <div class="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
                <h5 class="mb-0 fw-bold text-dark">Products & Rates</h5>
                <button class="btn btn-primary" onclick="app.openProductModal()"><i class="fas fa-plus"></i> Add Product</button>
            </div>
            <div class="card-body p-0">
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Color</th>
                                <th>Rate</th>
                                <th>Unit</th>
                                <th>Stock</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="products-table">
                            <!-- Populated by JS -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Product Modal -->
        <div class="modal fade" id="productModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Add / Edit Product</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="product-form" onsubmit="event.preventDefault(); app.saveProduct();">
                            <input type="hidden" id="prod-id">
                            <div class="mb-3">
                                <label class="form-label">Product Name</label>
                                <input type="text" class="form-control" id="prod-name" required>
                            </div>
                            <div class="row mb-3">
                                <div class="col-6">
                                    <label class="form-label">Category</label>
                                    <select class="form-select" id="prod-category">
                                    </select>
                                </div>
                                <div class="col-6">
                                    <label class="form-label">Unit</label>
                                    <select class="form-select" id="prod-unit">
                                    </select>
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col-6 col-md-4">
                                    <label class="form-label small mb-1">Purchase Rate</label>
                                    <input type="number" class="form-control" id="prod-purchase-rate" value="0">
                                </div>
                                <div class="col-6 col-md-4">
                                    <label class="form-label small mb-1">Market Rate</label>
                                    <input type="number" class="form-control" id="prod-market-rate" value="0">
                                </div>
                                <div class="col-6 col-md-4">
                                    <label class="form-label small mb-1">Retail Rate (Base)</label>
                                    <input type="number" class="form-control" id="prod-price" required>
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col-6 col-md-4">
                                    <label class="form-label small mb-1">Wholesale Rate</label>
                                    <input type="number" class="form-control" id="prod-wholesale-rate" value="0">
                                </div>
                                <div class="col-6 col-md-4">
                                    <label class="form-label small mb-1">VIP Rate</label>
                                    <input type="number" class="form-control" id="prod-vip-rate" value="0">
                                </div>
                                <div class="col-6 col-md-4">
                                    <label class="form-label small mb-1">Dealer Rate</label>
                                    <input type="number" class="form-control" id="prod-dealer-rate" value="0">
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col-6">
                                    <label class="form-label small mb-1">Opening Stock</label>
                                    <input type="number" class="form-control" id="prod-stock" value="0">
                                </div>
                                <div class="col-6">
                                    <label class="form-label small mb-1">Min. Sale Rate</label>
                                    <input type="number" class="form-control border-danger" id="prod-min-rate" value="0">
                                </div>
                            </div>
                            <button type="submit" class="btn btn-primary w-100">Save Product</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `,
    customers: `
        <div class="card border-0 shadow-sm mb-4">
            <div class="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
                <h5 class="mb-0 fw-bold text-dark">Customers Ledger</h5>
                <button class="btn btn-primary" onclick="app.openCustomerModal()"><i class="fas fa-plus"></i> Add Customer</button>
            </div>
            <div class="card-body p-0">
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-light">
                            <tr>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Type</th>
                                <th>Balance</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="customers-table">
                            <!-- Populated by JS -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Customer Modal -->
        <div class="modal fade" id="customerMgmtModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Add / Edit Customer</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="customer-form" onsubmit="event.preventDefault(); app.saveCustomer();">
                            <input type="hidden" id="cust-id">
                            <div class="mb-3">
                                <label class="form-label">Customer Name</label>
                                <input type="text" class="form-control" id="cust-name" required>
                            </div>
                            <div class="row mb-3">
                                <div class="col-6">
                                    <label class="form-label">Phone</label>
                                    <input type="text" class="form-control" id="cust-phone">
                                </div>
                                <div class="col-6">
                                    <label class="form-label">Type</label>
                                    <select class="form-select" id="cust-type">
                                        <option value="Retail">Retail Customer</option>
                                        <option value="Wholesale">Wholesale Customer</option>
                                        <option value="VIP">VIP Customer</option>
                                        <option value="Dealer">Dealer</option>
                                        <option value="Agent">Agent</option>
                                        <option value="Distributor">Distributor</option>
                                        <option value="Hotel">Hotel / Restaurant</option>
                                    </select>
                                </div>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Opening Balance (₹)</label>
                                <input type="number" class="form-control" id="cust-balance" value="0">
                                <small class="text-muted">Positive = They owe you.</small>
                            </div>
                            <button type="submit" class="btn btn-primary w-100">Save Customer</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>

        <!-- Ledger Modal -->
        <div class="modal fade" id="ledgerViewModal" tabindex="-1">
            <div class="modal-dialog modal-xl">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Party Ledger Statement</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body p-0">
                        <div class="p-3 bg-light d-flex justify-content-between align-items-center border-bottom">
                            <div>
                                <h4 class="mb-0 fw-bold" id="ledg-name">Name</h4>
                                <small class="text-muted" id="ledg-phone">Phone</small>
                            </div>
                            <div class="text-end">
                                <h6 class="mb-0">Running Balance</h6>
                                <h3 class="mb-0 fw-bold text-primary" id="ledg-bal">₹0.00</h3>
                            </div>
                        </div>
                        <div class="table-responsive">
                            <table class="table table-striped mb-0">
                                <thead class="table-dark">
                                    <tr>
                                        <th>Date</th>
                                        <th>Voucher/Bill</th>
                                        <th>Description</th>
                                        <th class="text-end">Debit (-)</th>
                                        <th class="text-end">Credit (+)</th>
                                        <th class="text-end">Balance</th>
                                    </tr>
                                </thead>
                                <tbody id="party-ledger-tbody"></tbody>
                            </table>
                        </div>
                    </div>
                    <div class="modal-footer bg-light">
                        <button type="button" class="btn btn-success" onclick="app.shareLedgerWA()"><i class="fab fa-whatsapp"></i> WhatsApp</button>
                        <button type="button" class="btn btn-primary" onclick="window.print()"><i class="fas fa-print"></i> Print Statement</button>
                    </div>
                </div>
            </div>
        </div>
    `,
    purchase: `
        <div class="row h-100">
            <!-- Purchase Terminal Left Side -->
            <div class="col-md-8 d-flex flex-column">
                <!-- Header Info -->
                <div class="card border-0 shadow-sm mb-3">
                    <div class="card-body bg-light p-3">
                        <div class="row g-2">
                            <div class="col-md-4">
                                <label class="form-label text-muted small mb-1">Supplier Name / Mobile</label>
                                <div class="input-group">
                                    <span class="input-group-text bg-white"><i class="fas fa-truck"></i></span>
                                    <input type="text" class="form-control" id="pur-supplier-search" placeholder="Search Supplier..." list="supplier-datalist">
                                    <datalist id="supplier-datalist"></datalist>
                                    <input type="hidden" id="pur-supplier-id">
                                </div>
                            </div>
                            <div class="col-md-3">
                                <label class="form-label text-muted small mb-1">Invoice / Lot No</label>
                                <input type="text" class="form-control" id="pur-invoice-no" placeholder="INV-12345">
                            </div>
                            <div class="col-md-2">
                                <label class="form-label text-muted small mb-1">Purchase Date</label>
                                <input type="date" class="form-control" id="pur-date">
                            </div>
                            <div class="col-md-3">
                                <label class="form-label text-muted small mb-1">Vehicle No</label>
                                <input type="text" class="form-control" id="pur-vehicle" placeholder="TN 00 XX 0000">
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Product Entry Row -->
                <div class="card border-0 shadow-sm mb-3">
                    <div class="card-body p-2 bg-primary bg-opacity-10">
                        <form onsubmit="event.preventDefault(); PurchaseLogic.addItem();" id="pur-add-item-form">
                            <div class="row g-2 align-items-end">
                                <div class="col-md-4">
                                    <label class="form-label small mb-1">Product</label>
                                    <input type="text" class="form-control border-primary" id="pur-item-search" placeholder="Search Product..." list="pur-product-datalist" required>
                                    <datalist id="pur-product-datalist"></datalist>
                                </div>
                                <div class="col-md-2">
                                    <label class="form-label small mb-1">Qty</label>
                                    <div class="input-group">
                                        <input type="number" class="form-control" id="pur-item-qty" min="0.01" step="0.01" required>
                                        <span class="input-group-text" id="pur-item-unit">KG</span>
                                    </div>
                                </div>
                                <div class="col-md-2">
                                    <label class="form-label small mb-1">Cost Rate (₹)</label>
                                    <input type="number" class="form-control" id="pur-item-rate" min="0" step="0.01" required>
                                </div>
                                <div class="col-md-2">
                                    <label class="form-label small mb-1">Sale Rate (MRP)</label>
                                    <input type="number" class="form-control" id="pur-item-mrp" min="0" step="0.01">
                                </div>
                                <div class="col-md-2">
                                    <button type="submit" class="btn btn-primary w-100"><i class="fas fa-plus"></i> Add</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>

                <!-- Cart Table -->
                <div class="card border-0 shadow-sm flex-grow-1 overflow-hidden">
                    <div class="card-body p-0 d-flex flex-column">
                        <div class="table-responsive flex-grow-1" style="max-height: 400px; overflow-y: auto;">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="table-dark sticky-top">
                                    <tr>
                                        <th width="5%">#</th>
                                        <th width="35%">Product Details</th>
                                        <th width="15%" class="text-center">Qty / Unit</th>
                                        <th width="15%" class="text-end">Cost Rate</th>
                                        <th width="20%" class="text-end">Total Amount</th>
                                        <th width="10%" class="text-center"><i class="fas fa-cog"></i></th>
                                    </tr>
                                </thead>
                                <tbody id="pur-cart-table">
                                    <tr><td colspan="6" class="text-center text-muted py-4">No items added to purchase yet.</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Summary Right Side -->
            <div class="col-md-4 d-flex flex-column">
                <div class="card border-0 shadow-sm bg-dark text-white mb-3">
                    <div class="card-body text-center py-4">
                        <h6 class="text-white-50 mb-1">PURCHASE ID</h6>
                        <h4 class="fw-bold mb-3 text-warning" id="pur-bill-no">PUR-1001</h4>
                        <h6 class="text-white-50 mb-1">GROSS TOTAL</h6>
                        <h1 class="display-5 fw-bold mb-0" id="pur-total-display">₹0.00</h1>
                    </div>
                </div>

                <div class="card border-0 shadow-sm mb-3">
                    <div class="card-body bg-light">
                        <div class="d-flex justify-content-between mb-2">
                            <span class="text-muted">Item Subtotal:</span>
                            <span class="fw-bold" id="pur-subtotal">₹0.00</span>
                        </div>
                        <div class="d-flex justify-content-between mb-2 align-items-center">
                            <span class="text-muted">Transport/Loading (+):</span>
                            <input type="number" class="form-control form-control-sm w-50 text-end" id="pur-charges" value="0" onchange="PurchaseLogic.calcTotals()">
                        </div>
                        <div class="d-flex justify-content-between mb-2 align-items-center">
                            <span class="text-muted">Discount (-):</span>
                            <input type="number" class="form-control form-control-sm w-50 text-end text-danger" id="pur-discount" value="0" onchange="PurchaseLogic.calcTotals()">
                        </div>
                        <hr>
                        <div class="d-flex justify-content-between">
                            <h5 class="mb-0 fw-bold">Net Amount:</h5>
                            <h5 class="mb-0 fw-bold text-success" id="pur-net-total">₹0.00</h5>
                        </div>
                    </div>
                </div>

                <!-- Payment Selection -->
                <div class="card border-0 shadow-sm flex-grow-1">
                    <div class="card-body d-flex flex-column">
                        <h6 class="fw-bold mb-3 text-muted">PAYMENT METHOD</h6>
                        <div class="row g-2 mb-3">
                            <div class="col-6"><button class="btn btn-outline-success w-100 active" id="btn-pur-pay-cash" onclick="PurchaseLogic.setPayment('CASH')">CASH</button></div>
                            <div class="col-6"><button class="btn btn-outline-success w-100" id="btn-pur-pay-upi" onclick="PurchaseLogic.setPayment('UPI')">UPI / BANK</button></div>
                        </div>
                        <div class="mb-3">
                            <button class="btn btn-outline-danger w-100" id="btn-pur-pay-credit" onclick="PurchaseLogic.setPayment('CREDIT')"><i class="fas fa-book"></i> CREDIT (PENDING)</button>
                        </div>
                        <div class="row g-2 mb-3 d-none" id="pur-split-box">
                            <div class="col-6">
                                <label class="small text-muted">Paid (₹)</label>
                                <input type="number" class="form-control" id="pur-paid-amount" oninput="PurchaseLogic.calcDue()">
                            </div>
                            <div class="col-6">
                                <label class="small text-muted">Due (₹)</label>
                                <input type="number" class="form-control" id="pur-due-amount" readonly>
                            </div>
                        </div>
                        <div class="mt-auto">
                            <button class="btn btn-primary btn-lg w-100 fw-bold py-3" onclick="PurchaseLogic.savePurchase()"><i class="fas fa-check-circle"></i> COMPLETE PURCHASE (F9)</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    expenses: `
        <div class="row h-100">
            <!-- Expense Entry Left Side -->
            <div class="col-md-5 d-flex flex-column">
                <div class="card border-0 shadow-sm flex-grow-1">
                    <div class="card-header bg-white border-0 py-3">
                        <h5 class="mb-0 fw-bold text-dark">Add New Expense</h5>
                    </div>
                    <div class="card-body bg-light">
                        <form onsubmit="event.preventDefault(); ExpenseLogic.saveExpense();" id="expense-form">
                            <div class="row g-2 mb-3">
                                <div class="col-md-6">
                                    <label class="form-label small text-muted mb-1">Date</label>
                                    <input type="date" class="form-control" id="exp-date" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label small text-muted mb-1">Voucher No</label>
                                    <input type="text" class="form-control bg-white" id="exp-voucher" readonly>
                                </div>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label small text-muted mb-1">Expense Category</label>
                                <select class="form-select" id="exp-category" required>
                                    <option value="" disabled selected>Select Category</option>
                                    <optgroup label="Market & Operational">
                                        <option value="Transport expense">Transport expense</option>
                                        <option value="Loading charge">Loading charge</option>
                                        <option value="Unloading charge">Unloading charge</option>
                                        <option value="Vehicle entry charges">Vehicle entry charges</option>
                                        <option value="Market auction fees">Market auction fees</option>
                                        <option value="Daily market fee">Daily market fee</option>
                                        <option value="Daily coolie charges">Daily coolie charges</option>
                                        <option value="Farmer payment expenses">Farmer payment expenses</option>
                                        <option value="Commission expense">Commission expense</option>
                                        <option value="Weight loss adjustment">Weight loss adjustment</option>
                                        <option value="Sack/packing material expense">Sack/packing material expense</option>
                                        <option value="Night market charges">Night market charges</option>
                                        <option value="Cold storage expense">Cold storage expense</option>
                                    </optgroup>
                                    <optgroup label="Staff & Wages">
                                        <option value="Worker salary">Worker salary</option>
                                        <option value="Staff advance">Staff advance</option>
                                        <option value="Food expense">Food/Tea expense</option>
                                    </optgroup>
                                    <optgroup label="Bills & Maintenance">
                                        <option value="EB current bill">EB current bill</option>
                                        <option value="Water bill">Water bill</option>
                                        <option value="Shop rent">Shop rent</option>
                                        <option value="Internet bill">Internet bill</option>
                                        <option value="Fuel expense">Fuel expense</option>
                                        <option value="Vehicle maintenance">Vehicle maintenance</option>
                                        <option value="Cleaning expense">Cleaning expense</option>
                                    </optgroup>
                                    <optgroup label="Administrative">
                                        <option value="Printing expense">Printing expense</option>
                                        <option value="Office expense">Office expense</option>
                                        <option value="Marketing expense">Marketing expense</option>
                                        <option value="Bank charges">Bank charges</option>
                                        <option value="GST expense">GST expense</option>
                                        <option value="Miscellaneous expense">Miscellaneous expense</option>
                                    </optgroup>
                                </select>
                            </div>

                            <div class="mb-3">
                                <label class="form-label small text-muted mb-1">Title / Description</label>
                                <input type="text" class="form-control" id="exp-title" placeholder="e.g. Tea for workers" required>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label small text-muted mb-1">Vendor / Person Name (Optional)</label>
                                <input type="text" class="form-control" id="exp-vendor" placeholder="e.g. Ramesh Transport">
                            </div>

                            <div class="row g-2 mb-4">
                                <div class="col-md-6">
                                    <label class="form-label small text-muted mb-1">Total Amount (₹)</label>
                                    <input type="number" class="form-control form-control-lg fw-bold text-danger" id="exp-amount" min="1" step="0.01" required>
                                </div>
                                <div class="col-md-6">
                                    <label class="form-label small text-muted mb-1">Payment Mode</label>
                                    <select class="form-select form-select-lg" id="exp-method" required>
                                        <option value="CASH">CASH</option>
                                        <option value="UPI">UPI</option>
                                        <option value="BANK">BANK TXN</option>
                                        <option value="CREDIT">CREDIT (UNPAID)</option>
                                    </select>
                                </div>
                            </div>

                            <button type="submit" class="btn btn-danger btn-lg w-100 fw-bold py-3"><i class="fas fa-minus-circle"></i> RECORD EXPENSE</button>
                        </form>
                    </div>
                </div>
            </div>

            <!-- Expense History & Summary Right Side -->
            <div class="col-md-7 d-flex flex-column">
                <div class="row g-3 mb-3">
                    <div class="col-md-6">
                        <div class="card border-0 shadow-sm bg-danger text-white h-100">
                            <div class="card-body">
                                <h6 class="text-white-50 mb-1">TODAY'S EXPENSES</h6>
                                <h2 class="fw-bold mb-0" id="exp-summary-today">₹0.00</h2>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="card border-0 shadow-sm bg-dark text-white h-100">
                            <div class="card-body">
                                <h6 class="text-white-50 mb-1">THIS MONTH</h6>
                                <h2 class="fw-bold mb-0" id="exp-summary-month">₹0.00</h2>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card border-0 shadow-sm flex-grow-1">
                    <div class="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
                        <h5 class="mb-0 fw-bold text-dark">Recent Expenses</h5>
                        <input type="date" class="form-control form-control-sm w-auto" id="exp-filter-date" onchange="ExpenseLogic.updateUI()">
                    </div>
                    <div class="card-body p-0">
                        <div class="table-responsive" style="max-height: 500px; overflow-y: auto;">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="table-light sticky-top">
                                    <tr>
                                        <th>Date</th>
                                        <th>Category</th>
                                        <th>Description</th>
                                        <th>Mode</th>
                                        <th class="text-end">Amount</th>
                                        <th class="text-center"><i class="fas fa-cog"></i></th>
                                    </tr>
                                </thead>
                                <tbody id="exp-history-table">
                                    <!-- Populated by JS -->
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    accounting: `
        <div class="row mb-4">
            <div class="col-md-3">
                <div class="card bg-success text-white h-100">
                    <div class="card-body text-center">
                        <h6 class="text-white-50">Total Cash In</h6>
                        <h2 class="fw-bold mb-0" id="acc-income">₹0.00</h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card bg-danger text-white h-100">
                    <div class="card-body text-center">
                        <h6 class="text-white-50">Total Cash Out</h6>
                        <h2 class="fw-bold mb-0" id="acc-expense">₹0.00</h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card bg-info text-white h-100">
                    <div class="card-body text-center">
                        <h6 class="text-white-50">Bank & UPI</h6>
                        <h2 class="fw-bold mb-0" id="acc-bank">₹0.00</h2>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card bg-primary text-white h-100">
                    <div class="card-body text-center">
                        <h6 class="text-white-50">Net Balance</h6>
                        <h2 class="fw-bold mb-0" id="acc-balance">₹0.00</h2>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="card border-0 shadow-sm mb-4">
            <div class="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
                <h5 class="mb-0 fw-bold text-dark">Add Ledger Entry</h5>
            </div>
            <div class="card-body bg-light">
                <form id="ledger-form" onsubmit="event.preventDefault(); app.saveLedgerEntry();">
                    <div class="row g-3">
                        <div class="col-md-2">
                            <label class="form-label">Date</label>
                            <input type="date" class="form-control" id="led-date" required>
                        </div>
                        <div class="col-md-2">
                            <label class="form-label">Type</label>
                            <select class="form-select" id="led-type">
                                <option value="IN">Cash IN (Receipt)</option>
                                <option value="OUT">Cash OUT (Payment)</option>
                            </select>
                        </div>
                        <div class="col-md-2">
                            <label class="form-label">Method</label>
                            <select class="form-select" id="led-method">
                                <option value="CASH">Cash</option>
                                <option value="UPI">UPI</option>
                                <option value="BANK">Bank Transfer</option>
                                <option value="ADJUSTMENT">Adjustment</option>
                            </select>
                        </div>
                        <div class="col-md-3">
                            <label class="form-label">Party / Category</label>
                            <input type="text" class="form-control" id="led-party" placeholder="Customer, Supplier, Expense..." list="party-datalist" required>
                            <datalist id="party-datalist"></datalist>
                        </div>
                        <div class="col-md-3">
                            <label class="form-label">Amount (₹)</label>
                            <input type="number" class="form-control" id="led-amount" required>
                        </div>
                        <div class="col-md-10">
                            <input type="text" class="form-control" id="led-desc" placeholder="Notes / Description">
                        </div>
                        <div class="col-md-2">
                            <button type="submit" class="btn btn-primary w-100 h-100"><i class="fas fa-plus"></i> Add Entry</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>

        <div class="card border-0 shadow-sm mb-4 bg-light">
            <div class="card-body p-3">
                <div class="row g-2 align-items-end">
                    <div class="col-md-2">
                        <label class="form-label mb-1">From Date</label>
                        <input type="date" class="form-control form-control-sm" id="acc-filter-from">
                    </div>
                    <div class="col-md-2">
                        <label class="form-label mb-1">To Date</label>
                        <input type="date" class="form-control form-control-sm" id="acc-filter-to">
                    </div>
                    <div class="col-md-2">
                        <label class="form-label mb-1">Mode</label>
                        <select class="form-select form-select-sm" id="acc-filter-mode" onchange="app.renderAccounting()">
                            <option value="all">All Modes</option>
                            <option value="CASH">Cash</option>
                            <option value="UPI">UPI</option>
                            <option value="BANK">Bank Transfer</option>
                            <option value="CREDIT">Credit</option>
                            <option value="SPLIT">Split (Cash+UPI)</option>
                        </select>
                    </div>
                    <div class="col-md-2">
                        <label class="form-label mb-1">Cust Type</label>
                        <select class="form-select form-select-sm" id="acc-filter-type" onchange="app.renderAccounting()">
                            <option value="all">All Types</option>
                            <option value="Retail">Retail / Walk-in</option>
                            <option value="Wholesale">Wholesale</option>
                            <option value="Credit">Credit Party</option>
                        </select>
                    </div>
                    <div class="col-md-4">
                        <button class="btn btn-primary btn-sm w-100" onclick="app.renderAccounting()"><i class="fas fa-filter"></i> Apply Filters</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="card border-0 shadow-sm">
            <div class="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
                <h5 class="mb-0 fw-bold text-dark">Comprehensive Cash Book</h5>
                <div>
                    <button class="btn btn-outline-success btn-sm me-2" onclick="window.print()"><i class="fas fa-print"></i> Print</button>
                    <button class="btn btn-outline-primary btn-sm" onclick="app.renderAccounting()"><i class="fas fa-sync"></i> Refresh</button>
                </div>
            </div>
            <div class="card-body p-0 table-responsive">
                <table class="table table-hover align-middle mb-0" id="print-cash-book">
                    <thead class="table-light">
                        <tr>
                            <th>Date</th>
                            <th>Party / Category</th>
                            <th>Description</th>
                            <th>Method</th>
                            <th class="text-success text-end">Credit (In)</th>
                            <th class="text-danger text-end">Debit (Out)</th>
                            <th class="text-primary text-end">Balance</th>
                        </tr>
                    </thead>
                    <tbody id="ledger-table"></tbody>
                </table>
            </div>
        </div>
    `,
    reports: `
        <div class="row g-3 mb-4">
            <div class="col-md-3">
                <div class="card border-0 shadow-sm bg-primary text-white h-100">
                    <div class="card-body">
                        <h6 class="text-white-50 small mb-1">TODAY'S SALES</h6>
                        <h3 class="fw-bold mb-0" id="rep-total-sales">₹0.00</h3>
                        <small class="text-white-50"><i class="fas fa-arrow-up"></i> <span id="rep-sales-count">0</span> Bills</small>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card border-0 shadow-sm bg-danger text-white h-100">
                    <div class="card-body">
                        <h6 class="text-white-50 small mb-1">TODAY'S EXPENSES</h6>
                        <h3 class="fw-bold mb-0" id="rep-total-expenses">₹0.00</h3>
                        <small class="text-white-50" id="rep-expense-top">Total Outs</small>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card border-0 shadow-sm bg-success text-white h-100">
                    <div class="card-body">
                        <h6 class="text-white-50 small mb-1">NET PROFIT (TODAY)</h6>
                        <h3 class="fw-bold mb-0" id="rep-net-profit">₹0.00</h3>
                        <small class="text-white-50">Estimated Margin</small>
                    </div>
                </div>
            </div>
            <div class="col-md-3">
                <div class="card border-0 shadow-sm bg-warning text-dark h-100">
                    <div class="card-body">
                        <h6 class="text-dark-50 small mb-1">PENDING COLLECTIONS</h6>
                        <h3 class="fw-bold mb-0" id="rep-pending">₹0.00</h3>
                        <small class="text-dark-50">From Credit Parties</small>
                    </div>
                </div>
            </div>
        </div>

        <ul class="nav nav-tabs border-0 mb-3" id="reportTabs" role="tablist">
            <li class="nav-item">
                <a class="nav-link active fw-bold border-0" data-bs-toggle="tab" href="#rep-dashboard"><i class="fas fa-chart-pie"></i> Dashboard</a>
            </li>
            <li class="nav-item">
                <a class="nav-link fw-bold border-0" data-bs-toggle="tab" href="#rep-sales-detail"><i class="fas fa-file-invoice"></i> Sales Report</a>
            </li>
            <li class="nav-item">
                <a class="nav-link fw-bold border-0" data-bs-toggle="tab" href="#rep-inventory"><i class="fas fa-boxes"></i> Stock Report</a>
            </li>
            <li class="nav-item">
                <a class="nav-link fw-bold border-0" data-bs-toggle="tab" href="#rep-ledger-summary"><i class="fas fa-address-book"></i> Ledger Balances</a>
            </li>
        </ul>

        <div class="tab-content">
            <div class="tab-pane fade show active" id="rep-dashboard">
                <div class="row g-3">
                    <div class="col-md-8">
                        <div class="card border-0 shadow-sm mb-3">
                            <div class="card-header bg-white border-0 py-3">
                                <h6 class="mb-0 fw-bold">Sales & Expense Trend (Last 7 Days)</h6>
                            </div>
                            <div class="card-body">
                                <canvas id="salesTrendChart" height="280"></canvas>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="card border-0 shadow-sm mb-3">
                            <div class="card-header bg-white border-0 py-3">
                                <h6 class="mb-0 fw-bold">Payment Modes</h6>
                            </div>
                            <div class="card-body">
                                <canvas id="paymentModeChart" height="280"></canvas>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="row g-3">
                    <div class="col-md-6">
                        <div class="card border-0 shadow-sm">
                            <div class="card-header bg-white border-0 py-3">
                                <h6 class="mb-0 fw-bold">Fast Moving Products</h6>
                            </div>
                            <div class="card-body p-0">
                                <div class="table-responsive">
                                    <table class="table table-hover mb-0 small">
                                        <thead class="table-light">
                                            <tr>
                                                <th>Product</th>
                                                <th class="text-center">Qty Sold</th>
                                                <th class="text-end">Revenue</th>
                                            </tr>
                                        </thead>
                                        <tbody id="rep-fast-moving"></tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="card border-0 shadow-sm">
                            <div class="card-header bg-white border-0 py-3">
                                <h6 class="mb-0 fw-bold">Low Stock Alerts</h6>
                            </div>
                            <div class="card-body p-0">
                                <div class="table-responsive">
                                    <table class="table table-hover mb-0 small">
                                        <thead class="table-light">
                                            <tr>
                                                <th>Product</th>
                                                <th class="text-center">Stock</th>
                                                <th class="text-center">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody id="rep-low-stock"></tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="tab-pane fade" id="rep-sales-detail">
                <div class="card border-0 shadow-sm">
                    <div class="card-body bg-light">
                        <div class="row g-2 align-items-end mb-3">
                            <div class="col-md-3">
                                <label class="small text-muted mb-1">From Date</label>
                                <input type="date" class="form-control form-control-sm" id="rep-sales-from">
                            </div>
                            <div class="col-md-3">
                                <label class="small text-muted mb-1">To Date</label>
                                <input type="date" class="form-control form-control-sm" id="rep-sales-to">
                            </div>
                            <div class="col-md-4">
                                <div class="btn-group w-100">
                                    <button class="btn btn-primary btn-sm" onclick="ReportLogic.generateSalesReport()"><i class="fas fa-sync"></i> Refresh</button>
                                    <button class="btn btn-success btn-sm" onclick="ReportLogic.exportSalesExcel()"><i class="fas fa-file-excel"></i> Excel</button>
                                    <button class="btn btn-danger btn-sm" onclick="ReportLogic.exportSalesPDF()"><i class="fas fa-file-pdf"></i> PDF</button>
                                </div>
                            </div>
                        </div>
                        <div class="table-responsive bg-white rounded shadow-sm">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="table-dark">
                                    <tr>
                                        <th>Bill #</th>
                                        <th>Date</th>
                                        <th>Customer</th>
                                        <th class="text-end">Gross</th>
                                        <th class="text-end">Total</th>
                                        <th>Mode</th>
                                    </tr>
                                </thead>
                                <tbody id="rep-sales-tbody"></tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <div class="tab-pane fade" id="rep-inventory">
                <div class="card border-0 shadow-sm">
                    <div class="card-body">
                         <div class="d-flex justify-content-between align-items-center mb-3">
                            <h5 class="fw-bold mb-0">Current Inventory Value</h5>
                            <button class="btn btn-sm btn-outline-primary" onclick="ReportLogic.initInventory()"><i class="fas fa-sync"></i> Refresh</button>
                         </div>
                         <div class="table-responsive">
                            <table class="table table-hover align-middle">
                                <thead class="table-light">
                                    <tr>
                                        <th>Product Name</th>
                                        <th class="text-center">Current Stock</th>
                                        <th class="text-end">Rate</th>
                                        <th class="text-end">Stock Value</th>
                                    </tr>
                                </thead>
                                <tbody id="rep-stock-tbody"></tbody>
                                <tfoot class="table-dark">
                                    <tr>
                                        <td colspan="3" class="text-end">Total Inventory Value:</td>
                                        <td class="text-end fw-bold" id="rep-stock-total">₹0.00</td>
                                    </tr>
                                </tfoot>
                            </table>
                         </div>
                    </div>
                </div>
            </div>

            <div class="tab-pane fade" id="rep-ledger-summary">
                 <div class="row g-3">
                    <div class="col-md-6">
                        <div class="card border-0 shadow-sm">
                            <div class="card-header bg-primary text-white py-3">
                                <h6 class="mb-0 fw-bold">Customer Outstanding</h6>
                            </div>
                            <div class="card-body p-0"><div class="table-responsive"><table class="table table-hover mb-0"><tbody id="rep-cust-due-tbody"></tbody></table></div></div>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="card border-0 shadow-sm">
                            <div class="card-header bg-danger text-white py-3">
                                <h6 class="mb-0 fw-bold">Supplier Outstanding</h6>
                            </div>
                            <div class="card-body p-0"><div class="table-responsive"><table class="table table-hover mb-0"><tbody id="rep-supp-due-tbody"></tbody></table></div></div>
                        </div>
                    </div>
                 </div>
            </div>
        </div>
    `,
    masters: `
        <div class="row">
            <div class="col-md-6">
                <div class="card border-0 shadow-sm mb-4">
                    <div class="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
                        <h5 class="mb-0 fw-bold text-dark">Categories</h5>
                        <button class="btn btn-sm btn-primary" onclick="app.addCategory()"><i class="fas fa-plus"></i> Add</button>
                    </div>
                    <div class="card-body p-0">
                        <ul class="list-group list-group-flush" id="category-list">
                            <!-- Populated by JS -->
                        </ul>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card border-0 shadow-sm mb-4">
                    <div class="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
                        <h5 class="mb-0 fw-bold text-dark">Units</h5>
                        <button class="btn btn-sm btn-primary" onclick="app.addUnit()"><i class="fas fa-plus"></i> Add</button>
                    </div>
                    <div class="card-body p-0">
                        <ul class="list-group list-group-flush" id="unit-list">
                            <!-- Populated by JS -->
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `,
    settings: `
        <div class="row">
            <div class="col-md-6">
                <div class="card border-0 shadow-sm mb-4">
                    <div class="card-header bg-white border-0 py-3">
                        <h5 class="mb-0 fw-bold text-dark">Printing Settings</h5>
                    </div>
                    <div class="card-body">
                        <div class="mb-3">
                            <label class="form-label">Default Printer Size</label>
                            <select class="form-select" id="set-printer">
                                <option value="80mm">Thermal 80mm</option>
                                <option value="58mm">Thermal 58mm</option>
                                <option value="A4">Standard A4 / A5</option>
                            </select>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Shop Header Name</label>
                            <input type="text" class="form-control" id="set-shop-name" value="V MASTER BILLING">
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Address Line</label>
                            <input type="text" class="form-control" id="set-address" value="City Main Market, Block A">
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Phone & GST</label>
                            <input type="text" class="form-control" id="set-phone" value="Ph: +91-9876543210 | GSTIN: 33ABCDE1234F1Z5">
                        </div>
                        <button class="btn btn-primary" onclick="app.saveSettings()">Save Print Settings</button>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card border-0 shadow-sm mb-4">
                    <div class="card-header bg-white border-0 py-3">
                        <h5 class="mb-0 fw-bold text-dark">System Data Actions</h5>
                    </div>
                    <div class="card-body">
                        <div class="d-grid gap-3">
                            <button class="btn btn-outline-danger" onclick="app.factoryReset()"><i class="fas fa-trash"></i> Factory Reset Local Data</button>
                            <button class="btn btn-outline-success" onclick="app.forceSync()"><i class="fas fa-cloud-upload-alt"></i> Force Cloud Sync</button>
                            <button class="btn btn-outline-info" onclick="app.closeDay()"><i class="fas fa-moon"></i> Daily Closing (Reset Day)</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    rates: `
        <div class="card border-0 shadow-sm mb-4">
            <div class="card-header bg-white border-0 py-3 d-flex justify-content-between align-items-center">
                <div>
                    <h5 class="mb-0 fw-bold text-dark"><i class="fas fa-money-bill-wave me-2 text-primary"></i> Daily Rate Management</h5>
                    <p class="text-muted small mb-0">Update wholesale and retail rates for all products in one place.</p>
                </div>
                <div class="d-flex gap-2">
                    <div class="input-group input-group-sm" style="width: 250px;">
                        <span class="input-group-text bg-white border-end-0"><i class="fas fa-search text-muted"></i></span>
                        <input type="text" class="form-control border-start-0" placeholder="Search products..." oninput="PricingLogic.filterBulkRates(this.value)">
                    </div>
                    <button class="btn btn-primary btn-sm px-3" onclick="PricingLogic.saveAllBulkRates()">
                        <i class="fas fa-save me-1"></i> Save All Changes
                    </button>
                </div>
            </div>
            <div class="card-body p-0">
                <div class="table-responsive" style="max-height: 70vh;">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-dark sticky-top">
                            <tr>
                                <th style="width: 25%">Product Name</th>
                                <th style="width: 15%">Category</th>
                                <th class="text-center" style="width: 15%">Retail Rate (Walk-in)</th>
                                <th class="text-center" style="width: 15%">Wholesale Rate</th>
                                <th class="text-center" style="width: 15%">VIP Rate</th>
                                <th class="text-center" style="width: 15%">Min. Rate</th>
                            </tr>
                        </thead>
                        <tbody id="bulk-rates-table">
                            <!-- Populated by JS -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `
};
