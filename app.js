// Apex Wholesale ERP & CRM state controller

// --- INITIAL SAMPLE DATA SEEDS ---
const DEFAULT_CUSTOMERS = [
    {
        id: "CUST-101",
        name: "Rajesh Kumar",
        businessName: "RK Distributors Ltd",
        phone: "9876543210",
        email: "rajesh@rkdistributors.com",
        gst: "27AAAAA1111A1Z1",
        type: "Distributor",
        status: "Active",
        followupDate: "2026-08-18",
        address: "Gala No. 4, Ground Floor, Sector 3, Vashi, Navi Mumbai, MH - 400703",
        notes: "Preferred logistics supplier. Always pays within 15 days.",
        followups: [
            {
                date: "2026-08-10",
                text: "Discussed bulk monsoon discounts. Customer interested in 100+ bags of Basmati Rice.",
                loggedBy: "Sales Agent"
            }
        ]
    },
    {
        id: "CUST-102",
        name: "Neha Sharma",
        businessName: "Metro Supermart",
        phone: "9123456789",
        email: "purchasing@metrosupermart.in",
        gst: "27BBBBB2222B2Z2",
        type: "Wholesale",
        status: "Lead",
        followupDate: "2026-08-14",
        address: "Metro Tower, Link Road, Andheri West, Mumbai, MH - 400053",
        notes: "Interested in sourcing organic grains. Needs a sample set.",
        followups: [
            {
                date: "2026-08-12",
                text: "Sent sample pricing sheets and brochures. Awaiting feedback.",
                loggedBy: "Admin"
            }
        ]
    },
    {
        id: "CUST-103",
        name: "Aman Gupta",
        businessName: "Gupta Kirana Store",
        phone: "8888777766",
        email: "amangupta@kiranamail.com",
        gst: "",
        type: "Retail",
        status: "Inactive",
        followupDate: "2026-09-01",
        address: "Shop No. 12, Shivaji Chowk, Pune, MH - 411002",
        notes: "Regular retail client. Currently slow season.",
        followups: []
    }
];

const DEFAULT_PRODUCTS = [
    {
        id: "PROD-201",
        name: "Premium Basmati Rice 5kg Bag",
        sku: "BR-BAS-PR5",
        category: "Grains",
        price: 499.00,
        stock: 120,
        minStockAlert: 25,
        location: "Aisle 2, Rack A"
    },
    {
        id: "PROD-202",
        name: "Refined Sunflower Oil 1L Bottle",
        sku: "OL-SUN-RF1",
        category: "Edible Oils",
        price: 145.00,
        stock: 12, // Low stock alert (Min Alert: 30)
        minStockAlert: 30,
        location: "Aisle 4, Rack C"
    },
    {
        id: "PROD-203",
        name: "Organic Wheat Flour 10kg Bag",
        sku: "FL-WHT-OR10",
        category: "Flour",
        price: 360.00,
        stock: 85,
        minStockAlert: 15,
        location: "Aisle 1, Rack B"
    },
    {
        id: "PROD-204",
        name: "Split Yellow Moong Dal 1kg Pack",
        sku: "DL-MNG-SP1",
        category: "Pulses",
        price: 180.00,
        stock: 8, // Low stock alert (Min Alert: 10)
        minStockAlert: 10,
        location: "Aisle 3, Rack A"
    }
];

const DEFAULT_CHALLANS = [
    {
        challanNum: "CH-20260812-001",
        customerId: "CUST-101",
        customerName: "RK Distributors Ltd",
        createdDate: "2026-08-12",
        createdBy: "Sales Agent",
        status: "Confirmed",
        totalQty: 25,
        totalPrice: 10635.00,
        products: [
            {
                id: "PROD-201",
                name: "Premium Basmati Rice 5kg Bag",
                sku: "BR-BAS-PR5",
                price: 499.00,
                qty: 15,
                total: 7485.00
            },
            {
                id: "PROD-203",
                name: "Organic Wheat Flour 10kg Bag",
                sku: "FL-WHT-OR10",
                price: 360.00,
                qty: 10,
                total: 3600.00
            }
        ]
    },
    {
        challanNum: "CH-20260812-002",
        customerId: "CUST-102",
        customerName: "Metro Supermart",
        createdDate: "2026-08-12",
        createdBy: "Admin",
        status: "Draft",
        totalQty: 5,
        totalPrice: 725.00,
        products: [
            {
                id: "PROD-202",
                name: "Refined Sunflower Oil 1L Bottle",
                sku: "OL-SUN-RF1",
                price: 145.00,
                qty: 5,
                total: 725.00
            }
        ]
    }
];

const DEFAULT_STOCK_LOGS = [
    {
        timestamp: "2026-08-12T10:15:30.000Z",
        productId: "PROD-201",
        productName: "Premium Basmati Rice 5kg Bag",
        sku: "BR-BAS-PR5",
        qty: 150,
        type: "IN",
        reason: "Initial Purchase Inward Log",
        user: "Warehouse Manager"
    },
    {
        timestamp: "2026-08-12T11:45:00.000Z",
        productId: "PROD-201",
        productName: "Premium Basmati Rice 5kg Bag",
        sku: "BR-BAS-PR5",
        qty: -15,
        type: "OUT",
        reason: "Challan CH-20260812-001 confirmation dispatch",
        user: "Sales Agent"
    },
    {
        timestamp: "2026-08-12T11:45:00.000Z",
        productId: "PROD-203",
        productName: "Organic Wheat Flour 10kg Bag",
        sku: "FL-WHT-OR10",
        qty: -10,
        type: "OUT",
        reason: "Challan CH-20260812-001 confirmation dispatch",
        user: "Sales Agent"
    }
];

// --- SEED LOCAL STORAGE ---
function seedDatabase() {
    if (!localStorage.getItem("erp_customers")) {
        localStorage.setItem("erp_customers", JSON.stringify(DEFAULT_CUSTOMERS));
    }
    if (!localStorage.getItem("erp_products")) {
        localStorage.setItem("erp_products", JSON.stringify(DEFAULT_PRODUCTS));
    }
    if (!localStorage.getItem("erp_challans")) {
        localStorage.setItem("erp_challans", JSON.stringify(DEFAULT_CHALLANS));
    }
    if (!localStorage.getItem("erp_stock_logs")) {
        localStorage.setItem("erp_stock_logs", JSON.stringify(DEFAULT_STOCK_LOGS));
    }
}

// --- STATE MANAGER ---
let state = {
    currentUser: null,
    activeTab: "dashboard",
    challanSubmitStatus: "Draft", // Temporary hold during challan submit
};

// Roles mapping & permissions
const ROLE_PERMISSIONS = {
    Admin: {
        title: "Administrator",
        canEditCRM: true,
        canEditInventory: true,
        canEditChallan: true,
        accessibleTabs: ["dashboard", "crm", "products", "challans", "stock-logs"]
    },
    Sales: {
        title: "Sales Executive",
        canEditCRM: true,
        canEditInventory: false,
        canEditChallan: true,
        accessibleTabs: ["dashboard", "crm", "challans"]
    },
    Warehouse: {
        title: "Warehouse In-charge",
        canEditCRM: false,
        canEditInventory: true,
        canEditChallan: false,
        accessibleTabs: ["dashboard", "products", "stock-logs"]
    },
    Accounts: {
        title: "Finance & Accounts",
        canEditCRM: false,
        canEditInventory: false,
        canEditChallan: false, // Audit only
        accessibleTabs: ["dashboard", "crm", "products", "challans", "stock-logs"]
    }
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    seedDatabase();
    initSystemClock();
    initTheme();
    checkSession();
});

// Clock Loader
function initSystemClock() {
    const clockEl = document.getElementById("system-time");
    const updateClock = () => {
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };
    setInterval(updateClock, 1000);
    updateClock();
}

// Dark/Light Theme Selector
function initTheme() {
    const btn = document.getElementById("theme-toggle");
    btn.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-theme");
        document.body.classList.toggle("light-theme", !isDark);
        localStorage.setItem("erp_theme", isDark ? "dark" : "light");
    });
    
    const savedTheme = localStorage.getItem("erp_theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        document.body.classList.remove("light-theme");
    }
}

// Session checker
function checkSession() {
    const savedUser = sessionStorage.getItem("erp_session");
    if (savedUser) {
        state.currentUser = JSON.parse(savedUser);
        loadPortalUI();
    } else {
        showLoginScreen();
    }
}

function showLoginScreen() {
    document.getElementById("app").classList.add("hidden");
    document.getElementById("login-screen").classList.remove("hidden");
}

function loadPortalUI() {
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
    
    // Set profile info
    document.getElementById("user-name").textContent = state.currentUser.name;
    document.getElementById("user-avatar-char").textContent = state.currentUser.name.charAt(0).toUpperCase();
    
    const roleBadge = document.getElementById("user-role-badge");
    roleBadge.textContent = state.currentUser.role;
    roleBadge.className = `badge badge-${state.currentUser.role === 'Admin' ? 'danger' : state.currentUser.role === 'Sales' ? 'primary' : state.currentUser.role === 'Warehouse' ? 'warning' : 'success'}`;
    
    // Limit menu items by permissions
    setupNavigationMenu();
    
    // Default to Dashboard
    switchTab("dashboard");
    
    showToast(`Logged in successfully as ${state.currentUser.role}`, "success");
}

// Role Quick Logins
function loginWithRole(role) {
    const mockUsers = {
        Admin: { name: "Ananya Iyer", role: "Admin" },
        Sales: { name: "Kabir Mehta", role: "Sales" },
        Warehouse: { name: "Vikram Rathore", role: "Warehouse" },
        Accounts: { name: "Suresh Pillai", role: "Accounts" }
    };
    
    state.currentUser = mockUsers[role];
    sessionStorage.setItem("erp_session", JSON.stringify(state.currentUser));
    loadPortalUI();
}

// Manual Login Form
function handleManualLogin(e) {
    e.preventDefault();
    const user = document.getElementById("login-username").value.trim().toLowerCase();
    const pass = document.getElementById("login-password").value;
    
    // Dummy login matching credentials to simulate real validation
    let matchedRole = null;
    if (user === "admin" && pass === "admin") matchedRole = "Admin";
    else if (user === "sales" && pass === "sales") matchedRole = "Sales";
    else if (user === "warehouse" && pass === "warehouse") matchedRole = "Warehouse";
    else if (user === "accounts" && pass === "accounts") matchedRole = "Accounts";
    
    if (matchedRole) {
        loginWithRole(matchedRole);
    } else {
        showToast("Invalid credentials. Try: admin/admin, sales/sales, etc.", "error");
    }
}

function logout() {
    sessionStorage.removeItem("erp_session");
    state.currentUser = null;
    showLoginScreen();
}

// --- NAV & ROUTING ---
function setupNavigationMenu() {
    const items = document.querySelectorAll(".sidebar-nav .nav-item");
    const allowed = ROLE_PERMISSIONS[state.currentUser.role].accessibleTabs;
    
    items.forEach(item => {
        const tab = item.getAttribute("data-tab");
        if (allowed.includes(tab)) {
            item.classList.remove("hidden");
        } else {
            item.classList.add("hidden");
        }
        
        // Remove existing listeners & add new ones
        item.replaceWith(item.cloneNode(true));
    });
    
    // Add click listeners to items
    const reloadedItems = document.querySelectorAll(".sidebar-nav .nav-item");
    reloadedItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const tab = item.getAttribute("data-tab");
            switchTab(tab);
        });
    });
}

function switchTab(tabId) {
    state.activeTab = tabId;
    
    // Change nav selection highlight
    document.querySelectorAll(".sidebar-nav .nav-item").forEach(item => {
        if (item.getAttribute("data-tab") === tabId) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });
    
    // Toggle active sections
    document.querySelectorAll(".tab-content").forEach(content => {
        if (content.id === `tab-${tabId}`) {
            content.classList.remove("hidden");
        } else {
            content.classList.add("hidden");
        }
    });
    
    // Change page title header text
    const titleEl = document.getElementById("current-page-title");
    titleEl.textContent = tabId.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
    
    // Trigger loader functions for each tab
    if (tabId === "dashboard") loadDashboardStats();
    else if (tabId === "crm") renderCRMList();
    else if (tabId === "products") renderProductList();
    else if (tabId === "challans") renderChallanList();
    else if (tabId === "stock-logs") renderStockLogsList();
}

// --- TOAST NOTIFICATIONS ---
function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <span>${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    container.appendChild(toast);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
        if (toast.parentElement) toast.remove();
    }, 4000);
}

// --- DATA ACCESS METHODS ---
function getCustomers() { return JSON.parse(localStorage.getItem("erp_customers")) || []; }
function saveCustomers(data) { localStorage.setItem("erp_customers", JSON.stringify(data)); }

function getProducts() { return JSON.parse(localStorage.getItem("erp_products")) || []; }
function saveProducts(data) { localStorage.setItem("erp_products", JSON.stringify(data)); }

function getChallans() { return JSON.parse(localStorage.getItem("erp_challans")) || []; }
function saveChallans(data) { localStorage.setItem("erp_challans", JSON.stringify(data)); }

function getStockLogs() { return JSON.parse(localStorage.getItem("erp_stock_logs")) || []; }
function saveStockLogs(data) { localStorage.setItem("erp_stock_logs", JSON.stringify(data)); }


// --- 1. DASHBOARD MODULE ---
function loadDashboardStats() {
    const customers = getCustomers();
    const products = getProducts();
    const challans = getChallans();
    
    // Stats cards count
    document.getElementById("stat-total-customers").textContent = customers.length;
    document.getElementById("stat-total-products").textContent = products.length;
    
    const confirmedCount = challans.filter(c => c.status === "Confirmed").length;
    const draftCount = challans.filter(c => c.status === "Draft").length;
    
    document.getElementById("stat-total-challans").textContent = confirmedCount;
    document.getElementById("stat-pending-challans").textContent = `${draftCount} Draft Challans`;
    
    // Low stock warnings alerts list
    const lowStockList = document.getElementById("low-stock-alerts-list");
    lowStockList.innerHTML = "";
    
    const lowStockProducts = products.filter(p => p.stock <= p.minStockAlert);
    document.getElementById("stat-stock-alert-count").textContent = `${lowStockProducts.length} Alerts`;
    document.getElementById("low-stock-alert-badge").textContent = `${lowStockProducts.length} Products`;
    
    if (lowStockProducts.length === 0) {
        lowStockList.innerHTML = `
            <div class="empty-state">
                <p>🎉 All products are above minimum stock quantities.</p>
            </div>
        `;
    } else {
        lowStockProducts.forEach(p => {
            const alertItem = document.createElement("div");
            alertItem.className = "alert-item";
            alertItem.innerHTML = `
                <div class="alert-item-info">
                    <strong>${p.name} (SKU: ${p.sku})</strong>
                    <span>Current Stock: <strong>${p.stock}</strong> units | Alert Level: <strong>${p.minStockAlert}</strong> units</span>
                </div>
                <div>
                    <span class="badge badge-danger">Low Stock</span>
                </div>
            `;
            lowStockList.appendChild(alertItem);
        });
    }
    
    // Load permission description list
    const permList = document.getElementById("role-permissions-list");
    permList.innerHTML = "";
    
    const roleConfig = ROLE_PERMISSIONS[state.currentUser.role];
    const bulletText = [
        `Active Role: <strong>${roleConfig.title}</strong>`,
        roleConfig.canEditCRM ? "✅ Can add/edit customers, log follow-up notes" : "❌ No customer CRM editing privileges (Read-Only/Hidden)",
        roleConfig.canEditInventory ? "✅ Can manage products, edit pricing, log manual stock adjustments" : "❌ No stock management permissions (Read-Only)",
        roleConfig.canEditChallan ? "✅ Can create sales challans and dispatch inventory" : "❌ No challan creation authority"
    ];
    
    bulletText.forEach(bullet => {
        const li = document.createElement("li");
        li.innerHTML = bullet;
        permList.appendChild(li);
    });
}


// --- 2. CUSTOMER CRM MODULE ---
function renderCRMList() {
    const customers = getCustomers();
    const query = document.getElementById("crm-search-input").value.toLowerCase().trim();
    const filter = document.getElementById("crm-status-filter").value;
    const body = document.getElementById("crm-table-body");
    
    // Control CRM actions button display based on roles
    const addBtn = document.getElementById("btn-add-customer");
    if (ROLE_PERMISSIONS[state.currentUser.role].canEditCRM) {
        addBtn.classList.remove("hidden");
    } else {
        addBtn.classList.add("hidden");
    }
    
    body.innerHTML = "";
    
    const filtered = customers.filter(c => {
        const matchesQuery = c.name.toLowerCase().includes(query) || 
                             c.businessName.toLowerCase().includes(query) || 
                             c.email.toLowerCase().includes(query) ||
                             c.phone.includes(query);
        const matchesFilter = (filter === "ALL" || c.status === filter);
        return matchesQuery && matchesFilter;
    });
    
    if (filtered.length === 0) {
        body.innerHTML = `<tr><td colspan="7" class="empty-state">No matching customer files found.</td></tr>`;
        return;
    }
    
    filtered.forEach(c => {
        const tr = document.createElement("tr");
        
        const statusClass = c.status === "Active" ? "badge-success" : c.status === "Lead" ? "badge-primary" : "badge-neutral";
        const roleConfig = ROLE_PERMISSIONS[state.currentUser.role];
        
        const actionButtons = `
            <div class="flex-end gap-md">
                <button class="btn btn-secondary btn-sm" onclick="openCustDetailsModal('${c.id}')">View CRM File</button>
                ${roleConfig.canEditCRM ? `<button class="btn btn-primary btn-sm" onclick="openCustomerModal('${c.id}')">Edit</button>` : ''}
            </div>
        `;
        
        tr.innerHTML = `
            <td>
                <strong>${c.name}</strong>
                <div class="text-light" style="font-size: 0.75rem;">ID: ${c.id}</div>
            </td>
            <td>${c.businessName}</td>
            <td>
                <div>📞 ${c.phone}</div>
                <div class="text-secondary">✉️ ${c.email}</div>
            </td>
            <td><span class="badge badge-neutral">${c.type}</span></td>
            <td><span class="badge ${statusClass}">${c.status}</span></td>
            <td class="font-semibold">${c.followupDate}</td>
            <td>${actionButtons}</td>
        `;
        
        body.appendChild(tr);
    });
}

// Customer Modals Handler
function openCustomerModal(id = null) {
    const modal = document.getElementById("customer-modal");
    const form = document.getElementById("customer-form");
    const title = document.getElementById("customer-modal-title");
    
    form.reset();
    
    if (id) {
        title.textContent = "Edit Customer Details";
        const c = getCustomers().find(cust => cust.id === id);
        if (c) {
            document.getElementById("customer-id").value = c.id;
            document.getElementById("cust-name").value = c.name;
            document.getElementById("cust-business").value = c.businessName;
            document.getElementById("cust-phone").value = c.phone;
            document.getElementById("cust-email").value = c.email;
            document.getElementById("cust-gst").value = c.gst;
            document.getElementById("cust-type").value = c.type;
            document.getElementById("cust-status").value = c.status;
            document.getElementById("cust-followup").value = c.followupDate;
            document.getElementById("cust-address").value = c.address;
            document.getElementById("cust-notes").value = c.notes;
        }
    } else {
        title.textContent = "Register New Customer";
        document.getElementById("customer-id").value = "";
        // Set default followup to 7 days in future
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        document.getElementById("cust-followup").value = nextWeek.toISOString().split('T')[0];
    }
    
    modal.classList.remove("hidden");
}

function closeCustomerModal() {
    document.getElementById("customer-modal").classList.add("hidden");
}

function saveCustomer(e) {
    e.preventDefault();
    const id = document.getElementById("customer-id").value;
    const customers = getCustomers();
    
    const custData = {
        name: document.getElementById("cust-name").value.trim(),
        businessName: document.getElementById("cust-business").value.trim(),
        phone: document.getElementById("cust-phone").value.trim(),
        email: document.getElementById("cust-email").value.trim(),
        gst: document.getElementById("cust-gst").value.trim().toUpperCase(),
        type: document.getElementById("cust-type").value,
        status: document.getElementById("cust-status").value,
        followupDate: document.getElementById("cust-followup").value,
        address: document.getElementById("cust-address").value.trim(),
        notes: document.getElementById("cust-notes").value.trim()
    };
    
    if (id) {
        // Edit Customer
        const index = customers.findIndex(c => c.id === id);
        if (index > -1) {
            customers[index] = { ...customers[index], ...custData };
            showToast("Customer file updated.", "success");
        }
    } else {
        // Add Customer
        const newId = "CUST-" + (100 + customers.length + 1);
        const newCust = {
            id: newId,
            ...custData,
            followups: []
        };
        customers.push(newCust);
        showToast("New customer registered successfully.", "success");
    }
    
    saveCustomers(customers);
    closeCustomerModal();
    renderCRMList();
}

// CRM History Details Modal
let activeCRMId = null;
function openCustDetailsModal(id) {
    activeCRMId = id;
    const c = getCustomers().find(cust => cust.id === id);
    if (!c) return;
    
    document.getElementById("det-cust-name").textContent = c.name;
    document.getElementById("det-cust-meta").textContent = `ID: ${c.id} | Phone: ${c.phone} | Email: ${c.email}`;
    document.getElementById("det-cust-business").textContent = c.businessName;
    document.getElementById("det-cust-gst").textContent = c.gst ? `GSTIN: ${c.gst}` : "GST: Not Provided";
    document.getElementById("det-cust-type").textContent = c.type;
    document.getElementById("det-cust-status").textContent = c.status;
    
    const statusEl = document.getElementById("det-cust-status");
    statusEl.className = `badge badge-${c.status === 'Active' ? 'success' : c.status === 'Lead' ? 'primary' : 'neutral'}`;
    
    document.getElementById("det-cust-followup").textContent = c.followupDate;
    
    // Set followups date form input to current followupDate as default suggestion
    document.getElementById("new-followup-date").value = c.followupDate;
    document.getElementById("new-followup-text").value = "";
    
    renderCRMTimeline(c);
    
    // Log permissions check: accounts and warehouse cannot log followups
    const logForm = document.getElementById("followup-form");
    if (ROLE_PERMISSIONS[state.currentUser.role].canEditCRM) {
        logForm.style.display = "block";
    } else {
        logForm.style.display = "none";
    }
    
    document.getElementById("cust-details-modal").classList.remove("hidden");
}

function renderCRMTimeline(customer) {
    const timeline = document.getElementById("timeline-container");
    timeline.innerHTML = "";
    
    // Prepend default Notes if present
    const allNotes = [];
    if (customer.notes) {
        allNotes.push({
            date: "Created",
            text: `Initial profile account note: ${customer.notes}`,
            loggedBy: "System"
        });
    }
    
    // Append formal followups
    allNotes.push(...customer.followups);
    
    if (allNotes.length === 0) {
        timeline.innerHTML = `<p class="text-light">No historical interaction logs recorded yet.</p>`;
        return;
    }
    
    // Display latest follow-ups at the top
    allNotes.reverse().forEach(log => {
        const item = document.createElement("div");
        item.className = "timeline-item";
        item.innerHTML = `
            <div class="timeline-header">
                <span>By: <strong>${log.loggedBy}</strong></span>
                <span>Date: ${log.date}</span>
            </div>
            <div class="timeline-content">
                ${log.text}
            </div>
        `;
        timeline.appendChild(item);
    });
}

function closeCustDetailsModal() {
    document.getElementById("cust-details-modal").classList.add("hidden");
    activeCRMId = null;
}

function addFollowupNote(e) {
    e.preventDefault();
    if (!activeCRMId) return;
    
    const customers = getCustomers();
    const index = customers.findIndex(c => c.id === activeCRMId);
    if (index === -1) return;
    
    const noteText = document.getElementById("new-followup-text").value.trim();
    const nextDate = document.getElementById("new-followup-date").value;
    const nowStr = new Date().toISOString().split('T')[0];
    
    customers[index].followupDate = nextDate;
    customers[index].followups.push({
        date: nowStr,
        text: noteText,
        loggedBy: state.currentUser.name
    });
    
    saveCustomers(customers);
    
    // Update live CRM details modal display
    openCustDetailsModal(activeCRMId);
    showToast("CRM follow-up logs updated successfully.", "success");
    
    // Render parents tabs if needed
    renderCRMList();
}


// --- 3. PRODUCTS & INVENTORY MODULE ---
function renderProductList() {
    const products = getProducts();
    const query = document.getElementById("product-search-input").value.toLowerCase().trim();
    const filter = document.getElementById("product-stock-filter").value;
    const body = document.getElementById("product-table-body");
    
    // Edit buttons display
    const addBtn = document.getElementById("btn-add-product");
    if (ROLE_PERMISSIONS[state.currentUser.role].canEditInventory) {
        addBtn.classList.remove("hidden");
    } else {
        addBtn.classList.add("hidden");
    }
    
    body.innerHTML = "";
    
    const filtered = products.filter(p => {
        const matchesQuery = p.name.toLowerCase().includes(query) || p.sku.toLowerCase().includes(query);
        const matchesFilter = (filter === "ALL" || (filter === "LOW" && p.stock <= p.minStockAlert));
        return matchesQuery && matchesFilter;
    });
    
    if (filtered.length === 0) {
        body.innerHTML = `<tr><td colspan="7" class="empty-state">No matching product stock items found.</td></tr>`;
        return;
    }
    
    filtered.forEach(p => {
        const tr = document.createElement("tr");
        const isLow = p.stock <= p.minStockAlert;
        
        const roleConfig = ROLE_PERMISSIONS[state.currentUser.role];
        const actions = `
            <div class="flex-end gap-md">
                ${roleConfig.canEditInventory ? `
                    <button class="btn btn-warning btn-sm" onclick="openStockAdjustmentModal('${p.id}')">Adjust Stock</button>
                    <button class="btn btn-primary btn-sm" onclick="openProductModal('${p.id}')">Edit</button>
                ` : '<span class="text-light" style="font-size: 0.8rem;">Read Only</span>'}
            </div>
        `;
        
        tr.innerHTML = `
            <td>
                <strong>${p.name}</strong>
                <div class="text-light" style="font-size: 0.75rem;">ID: ${p.id}</div>
            </td>
            <td><code style="font-weight: 600;">${p.sku}</code></td>
            <td>${p.category}</td>
            <td>₹${p.price.toFixed(2)}</td>
            <td>
                <span class="font-semibold ${isLow ? 'text-danger' : 'text-success'}">${p.stock}</span>
                ${isLow ? `<span class="badge badge-danger ml-xs">Low Stock Alert</span>` : ''}
            </td>
            <td>${p.location}</td>
            <td>${actions}</td>
        `;
        body.appendChild(tr);
    });
}

// Product add/edit modal handlers
function openProductModal(id = null) {
    const modal = document.getElementById("product-modal");
    const form = document.getElementById("product-form");
    const title = document.getElementById("product-modal-title");
    
    form.reset();
    document.getElementById("prod-stock").disabled = false; // Enabled for new creation
    
    if (id) {
        title.textContent = "Edit Product Information";
        const p = getProducts().find(prod => prod.id === id);
        if (p) {
            document.getElementById("product-id").value = p.id;
            document.getElementById("prod-name").value = p.name;
            document.getElementById("prod-sku").value = p.sku;
            document.getElementById("prod-category").value = p.category;
            document.getElementById("prod-price").value = p.price;
            document.getElementById("prod-stock").value = p.stock;
            document.getElementById("prod-stock").disabled = true; // Block stock modifications directly, force Stock adjustment log flow
            document.getElementById("prod-alert-qty").value = p.minStockAlert;
            document.getElementById("prod-location").value = p.location;
        }
    } else {
        title.textContent = "Register New SKU Product";
        document.getElementById("product-id").value = "";
    }
    
    modal.classList.remove("hidden");
}

function closeProductModal() {
    document.getElementById("product-modal").classList.add("hidden");
}

function saveProduct(e) {
    e.preventDefault();
    const id = document.getElementById("product-id").value;
    const products = getProducts();
    
    const prodData = {
        name: document.getElementById("prod-name").value.trim(),
        sku: document.getElementById("prod-sku").value.trim().toUpperCase(),
        category: document.getElementById("prod-category").value.trim(),
        price: parseFloat(document.getElementById("prod-price").value),
        minStockAlert: parseInt(document.getElementById("prod-alert-qty").value),
        location: document.getElementById("prod-location").value.trim()
    };
    
    if (id) {
        // Edit product
        const index = products.findIndex(p => p.id === id);
        if (index > -1) {
            products[index] = { ...products[index], ...prodData };
            showToast("Product configuration updated successfully.", "success");
        }
    } else {
        // Create new product
        const newId = "PROD-" + (200 + products.length + 1);
        const initialStock = parseInt(document.getElementById("prod-stock").value) || 0;
        const newProduct = {
            id: newId,
            ...prodData,
            stock: initialStock
        };
        products.push(newProduct);
        
        // Log the initial stock movement
        if (initialStock > 0) {
            logStockMovement(newId, initialStock, "IN", "Initial product stock seed inward", state.currentUser.name);
        }
        showToast("New product SKU logged.", "success");
    }
    
    saveProducts(products);
    closeProductModal();
    renderProductList();
}

// Manual Stock Adjustment Logic
function openStockAdjustmentModal(productId) {
    const p = getProducts().find(prod => prod.id === productId);
    if (!p) return;
    
    document.getElementById("adjust-product-id").value = p.id;
    document.getElementById("adjust-prod-display").textContent = `${p.name} (Available: ${p.stock})`;
    document.getElementById("adjust-qty").value = "";
    document.getElementById("adjust-reason").selectedIndex = 0;
    
    document.getElementById("stock-adjustment-modal").classList.remove("hidden");
}

function closeStockAdjustmentModal() {
    document.getElementById("stock-adjustment-modal").classList.add("hidden");
}

function saveStockAdjustment(e) {
    e.preventDefault();
    const pid = document.getElementById("adjust-product-id").value;
    const qtyChange = parseInt(document.getElementById("adjust-qty").value);
    const reason = document.getElementById("adjust-reason").value;
    
    if (isNaN(qtyChange) || qtyChange === 0) {
        showToast("Quantity adjustment cannot be zero.", "error");
        return;
    }
    
    const products = getProducts();
    const index = products.findIndex(p => p.id === pid);
    if (index === -1) return;
    
    const currentProduct = products[index];
    const newStock = currentProduct.stock + qtyChange;
    
    // Business Logic Validation: Stock cannot go negative
    if (newStock < 0) {
        showToast(`Stock reduction failed. Cannot deduct more than available quantity (${currentProduct.stock}).`, "error");
        return;
    }
    
    // Apply adjustment
    currentProduct.stock = newStock;
    saveProducts(products);
    
    // Log the transaction
    const dir = qtyChange > 0 ? "IN" : "OUT";
    logStockMovement(pid, qtyChange, dir, reason, state.currentUser.name);
    
    showToast("Inventory stock updated.", "success");
    closeStockAdjustmentModal();
    renderProductList();
}

function logStockMovement(productId, qty, type, reason, user) {
    const logs = getStockLogs();
    const p = getProducts().find(prod => prod.id === productId) || {};
    
    const newLog = {
        timestamp: new Date().toISOString(),
        productId: productId,
        productName: p.name || "Unknown SKU",
        sku: p.sku || "N/A",
        qty: qty,
        type: type,
        reason: reason,
        user: user
    };
    
    logs.push(newLog);
    saveStockLogs(logs);
}


// --- 4. SALES CHALLAN FLOW ---

let currentChallanItems = [];

function openNewChallanPanel() {
    // Role access authorization check
    if (!ROLE_PERMISSIONS[state.currentUser.role].canEditChallan) {
        showToast("Permission Denied: Your account role is unauthorized to generate sales challans.", "error");
        return;
    }
    
    const panel = document.getElementById("challan-form-panel");
    const select = document.getElementById("challan-customer-select");
    
    // Load Active Customers
    select.innerHTML = '<option value="">-- Choose Customer Business --</option>';
    getCustomers().filter(c => c.status === "Active").forEach(c => {
        select.innerHTML += `<option value="${c.id}">${c.businessName} (${c.name})</option>`;
    });
    
    // Reset Form items
    document.getElementById("new-challan-form").reset();
    document.getElementById("challan-num-preview").value = `CH-${Date.now().toString().slice(-8)}`;
    document.getElementById("line-items-container").innerHTML = "";
    currentChallanItems = [];
    updateChallanTotals();
    
    panel.classList.remove("hidden");
    // Scroll to panel
    panel.scrollIntoView({ behavior: 'smooth' });
}

function closeNewChallanPanel() {
    document.getElementById("challan-form-panel").classList.add("hidden");
}

function addChallanLineItem() {
    const container = document.getElementById("line-items-container");
    const index = currentChallanItems.length;
    
    const row = document.createElement("div");
    row.className = "line-item-row";
    row.id = `challan-row-${index}`;
    
    const products = getProducts();
    let productOptions = '<option value="">-- Select SKU Product --</option>';
    products.forEach(p => {
        productOptions += `<option value="${p.id}">${p.name} (${p.sku})</option>`;
    });
    
    row.innerHTML = `
        <div class="col-product">
            <select class="form-select select-line-product" onchange="handleLineProductChange(${index}, this.value)" required>
                ${productOptions}
            </select>
        </div>
        <div class="col-price text-right text-secondary" id="line-price-${index}">₹0.00</div>
        <div class="col-stock text-right text-secondary font-semibold" id="line-stock-${index}">0</div>
        <div class="col-qty">
            <input type="number" class="form-control" id="line-qty-${index}" min="1" required oninput="handleLineQtyChange(${index}, this.value)">
        </div>
        <div class="col-total text-right" id="line-total-${index}">₹0.00</div>
        <div class="col-actions">
            <button type="button" class="close-btn-circle" onclick="removeChallanLineItem(${index})" style="background-color: var(--danger-soft); color: var(--danger)">&times;</button>
        </div>
    `;
    
    container.appendChild(row);
    currentChallanItems.push({
        id: "",
        name: "",
        sku: "",
        price: 0,
        qty: 0,
        total: 0
    });
}

function removeChallanLineItem(index) {
    const row = document.getElementById(`challan-row-${index}`);
    if (row) row.remove();
    currentChallanItems[index] = null; // Mark as deleted
    updateChallanTotals();
}

function handleLineProductChange(index, productId) {
    if (!productId) {
        currentChallanItems[index] = { id: "", name: "", sku: "", price: 0, qty: 0, total: 0 };
        document.getElementById(`line-price-${index}`).textContent = "₹0.00";
        document.getElementById(`line-stock-${index}`).textContent = "0";
        document.getElementById(`line-total-${index}`).textContent = "₹0.00";
        updateChallanTotals();
        return;
    }
    
    const p = getProducts().find(prod => prod.id === productId);
    if (p) {
        currentChallanItems[index].id = p.id;
        currentChallanItems[index].name = p.name;
        currentChallanItems[index].sku = p.sku;
        currentChallanItems[index].price = p.price;
        
        document.getElementById(`line-price-${index}`).textContent = `₹${p.price.toFixed(2)}`;
        document.getElementById(`line-stock-${index}`).textContent = p.stock;
        
        // Retain quantity if typed previously
        const inputQty = parseInt(document.getElementById(`line-qty-${index}`).value) || 0;
        currentChallanItems[index].qty = inputQty;
        currentChallanItems[index].total = p.price * inputQty;
        document.getElementById(`line-total-${index}`).textContent = `₹${currentChallanItems[index].total.toFixed(2)}`;
        
        updateChallanTotals();
    }
}

function handleLineQtyChange(index, qtyStr) {
    const qty = parseInt(qtyStr) || 0;
    const item = currentChallanItems[index];
    if (!item) return;
    
    item.qty = qty;
    item.total = item.price * qty;
    document.getElementById(`line-total-${index}`).textContent = `₹${item.total.toFixed(2)}`;
    updateChallanTotals();
}

function updateChallanTotals() {
    let grandQty = 0;
    let grandPrice = 0;
    
    currentChallanItems.forEach(item => {
        if (item && item.id) {
            grandQty += item.qty;
            grandPrice += item.total;
        }
    });
    
    document.getElementById("challan-grand-qty").textContent = grandQty;
    document.getElementById("challan-grand-price").textContent = `₹${grandPrice.toFixed(2)}`;
}

// Capture button state on form submission
function setChallanSubmitStatus(status) {
    state.challanSubmitStatus = status;
}

function saveChallan(e) {
    e.preventDefault();
    
    const customerId = document.getElementById("challan-customer-select").value;
    const challanNum = document.getElementById("challan-num-preview").value;
    
    if (!customerId) {
        showToast("Please choose a valid customer business.", "error");
        return;
    }
    
    // Filter out deleted rows or empty rows
    const validItems = currentChallanItems.filter(item => item && item.id && item.qty > 0);
    if (validItems.length === 0) {
        showToast("Please add at least one valid product SKU and quantity.", "error");
        return;
    }
    
    const products = getProducts();
    const status = state.challanSubmitStatus;
    
    // Business Logic: If status is Confirmed, perform stock validation and deduction
    if (status === "Confirmed") {
        let hasInventoryError = false;
        
        validItems.forEach(item => {
            const originalProd = products.find(p => p.id === item.id);
            if (!originalProd || originalProd.stock < item.qty) {
                showToast(`Insufficient Stock! Cannot confirm challan. Product '${item.name}' only has ${originalProd ? originalProd.stock : 0} units left in warehouse.`, "error");
                hasInventoryError = true;
            }
        });
        
        if (hasInventoryError) return; // Exit transaction
        
        // Deduct inventory stock levels and write transaction movements logs
        validItems.forEach(item => {
            const originalProd = products.find(p => p.id === item.id);
            originalProd.stock -= item.qty;
            
            logStockMovement(item.id, -item.qty, "OUT", `Dispatch sales order challan reference: ${challanNum}`, state.currentUser.name);
        });
        saveProducts(products); // Commit Inventory
    }
    
    // Assemble Challan Object
    const customers = getCustomers();
    const cust = customers.find(c => c.id === customerId);
    
    let grandQty = 0;
    let grandPrice = 0;
    validItems.forEach(item => {
        grandQty += item.qty;
        grandPrice += item.total;
    });
    
    const newChallan = {
        challanNum: challanNum,
        customerId: customerId,
        customerName: cust ? cust.businessName : "Walk-in Customer",
        createdDate: new Date().toISOString().split('T')[0],
        createdBy: state.currentUser.name,
        status: status,
        totalQty: grandQty,
        totalPrice: grandPrice,
        products: validItems // Challan stores a snapshot of the products at purchase price and metadata
    };
    
    const challans = getChallans();
    challans.unshift(newChallan); // Prepend to history list
    saveChallans(challans);
    
    showToast(`Sales Challan ${challanNum} generated as [${status}].`, "success");
    closeNewChallanPanel();
    renderChallanList();
}

function renderChallanList() {
    const challans = getChallans();
    const query = document.getElementById("challan-search-input").value.toLowerCase().trim();
    const body = document.getElementById("challans-table-body");
    
    body.innerHTML = "";
    
    const filtered = challans.filter(c => {
        return c.challanNum.toLowerCase().includes(query) || c.customerName.toLowerCase().includes(query);
    });
    
    if (filtered.length === 0) {
        body.innerHTML = `<tr><td colspan="8" class="empty-state">No transaction invoices/challans found.</td></tr>`;
        return;
    }
    
    filtered.forEach(c => {
        const tr = document.createElement("tr");
        
        const statusClass = c.status === "Confirmed" ? "badge-success" : c.status === "Draft" ? "badge-warning" : "badge-neutral";
        
        // Compile quick item preview tags
        const itemTags = c.products.map(p => `<span class="item-badge">${p.name.split(' ')[0]} x${p.qty}</span>`).join('');
        
        tr.innerHTML = `
            <td><strong>${c.challanNum}</strong></td>
            <td>${c.customerName}</td>
            <td>${c.createdDate}</td>
            <td class="badge-col">${itemTags}</td>
            <td>${c.totalQty}</td>
            <td><span class="badge ${statusClass}">${c.status}</span></td>
            <td><span style="font-size:0.85rem;">${c.createdBy}</span></td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="openChallanDetailModal('${c.challanNum}')">Open File</button>
            </td>
        `;
        body.appendChild(tr);
    });
}

function openChallanDetailModal(num) {
    const c = getChallans().find(challan => challan.challanNum === num);
    if (!c) return;
    
    const body = document.getElementById("challan-detail-body");
    const footer = document.getElementById("challan-detail-footer");
    
    const statusClass = c.status === "Confirmed" ? "badge-success" : c.status === "Draft" ? "badge-warning" : "badge-neutral";
    
    let itemsHTML = "";
    c.products.forEach(p => {
        itemsHTML += `
            <div class="line-item-row" style="border-bottom: 1px solid var(--border-color)">
                <div class="col-product">
                    <strong>${p.name}</strong><br>
                    <code style="font-size:0.75rem;">${p.sku}</code>
                </div>
                <div class="col-price text-right">₹${p.price.toFixed(2)}</div>
                <div class="col-qty text-right">${p.qty}</div>
                <div class="col-total text-right font-semibold">₹${p.total.toFixed(2)}</div>
            </div>
        `;
    });
    
    body.innerHTML = `
        <div class="challan-view-grid mb-md">
            <div>
                <span class="label text-light" style="font-size: 0.75rem; text-transform: uppercase;">Customer Client</span>
                <h4>${c.customerName}</h4>
                <p class="text-secondary" style="font-size:0.85rem;">Challan Ref: ${c.challanNum}</p>
                <p class="text-secondary" style="font-size:0.85rem;">Date Generated: ${c.createdDate}</p>
            </div>
            <div style="text-align: right;">
                <span class="label text-light" style="font-size: 0.75rem; text-transform: uppercase;">Transaction Status</span>
                <div><span class="badge ${statusClass}" style="font-size:0.9rem; padding: 6px 14px;">${c.status}</span></div>
                <p class="text-secondary mt-sm" style="font-size:0.85rem;">Created by: ${c.createdBy}</p>
            </div>
        </div>
        
        <div class="details-divider mb-md"></div>
        
        <div class="line-items-section">
            <h4 class="mb-sm">Billed Product Snaps</h4>
            <div class="line-items-header">
                <span class="col-product">Product Description</span>
                <span class="col-price text-right">Price</span>
                <span class="col-qty text-right">Qty Billed</span>
                <span class="col-total text-right">Line Total</span>
            </div>
            <div>
                ${itemsHTML}
            </div>
            
            <div class="form-summary-row border-top pt-md mt-md flex-end">
                <div class="challan-total-display">
                    Total Billed: <strong>₹${c.totalPrice.toFixed(2)}</strong>
                </div>
            </div>
        </div>
    `;
    
    // Dynamic Modal Actions
    footer.innerHTML = "";
    
    // Standard Close Button
    const closeBtn = document.createElement("button");
    closeBtn.className = "btn btn-secondary";
    closeBtn.textContent = "Close File";
    closeBtn.onclick = closeChallanDetailModal;
    footer.appendChild(closeBtn);
    
    // Export PDF Bonus button
    const pdfBtn = document.createElement("button");
    pdfBtn.className = "btn btn-secondary";
    pdfBtn.innerHTML = `📄 Print/Export Invoice`;
    pdfBtn.onclick = () => {
        window.print();
    };
    footer.appendChild(pdfBtn);
    
    // If Draft, show Admin and Sales actions to Cancel or Confirm
    const canManage = ROLE_PERMISSIONS[state.currentUser.role].canEditChallan;
    if (c.status === "Draft" && canManage) {
        const cancelBtn = document.createElement("button");
        cancelBtn.className = "btn btn-danger";
        cancelBtn.textContent = "Cancel Challan";
        cancelBtn.onclick = () => updateChallanStatus(c.challanNum, "Cancelled");
        
        const confirmBtn = document.createElement("button");
        confirmBtn.className = "btn btn-success";
        confirmBtn.textContent = "Confirm Dispatch & Deduct Stock";
        confirmBtn.onclick = () => updateChallanStatus(c.challanNum, "Confirmed");
        
        footer.insertBefore(cancelBtn, closeBtn);
        footer.insertBefore(confirmBtn, closeBtn);
    } else if (c.status === "Confirmed" && canManage) {
        // If confirmed, allowed to cancel and restore stock levels
        const cancelBtn = document.createElement("button");
        cancelBtn.className = "btn btn-danger";
        cancelBtn.textContent = "Cancel Order (Restores Stock)";
        cancelBtn.onclick = () => updateChallanStatus(c.challanNum, "Cancelled");
        footer.insertBefore(cancelBtn, closeBtn);
    }
    
    document.getElementById("challan-detail-modal").classList.remove("hidden");
}

function closeChallanDetailModal() {
    document.getElementById("challan-detail-modal").classList.add("hidden");
}

function updateChallanStatus(challanNum, targetStatus) {
    const challans = getChallans();
    const index = challans.findIndex(c => c.challanNum === challanNum);
    if (index === -1) return;
    
    const challan = challans[index];
    const products = getProducts();
    
    if (targetStatus === "Confirmed" && challan.status === "Draft") {
        // Perform Stock Level validations
        let inventoryError = false;
        challan.products.forEach(item => {
            const orig = products.find(p => p.id === item.id);
            if (!orig || orig.stock < item.qty) {
                showToast(`Stock levels depleted! Product '${item.name}' only has ${orig ? orig.stock : 0} units.`, "error");
                inventoryError = true;
            }
        });
        if (inventoryError) return;
        
        // Deduct inventory levels
        challan.products.forEach(item => {
            const orig = products.find(p => p.id === item.id);
            orig.stock -= item.qty;
            logStockMovement(item.id, -item.qty, "OUT", `Dispatched challan confirmation: ${challanNum}`, state.currentUser.name);
        });
        
        saveProducts(products);
    } else if (targetStatus === "Cancelled" && challan.status === "Confirmed") {
        // Restock inventory levels back (Reversal transaction)
        challan.products.forEach(item => {
            const orig = products.find(p => p.id === item.id);
            if (orig) {
                orig.stock += item.qty;
                logStockMovement(item.id, item.qty, "IN", `Cancelled order reversal restock ref: ${challanNum}`, state.currentUser.name);
            }
        });
        saveProducts(products);
    }
    
    challan.status = targetStatus;
    saveChallans(challans);
    
    showToast(`Challan status updated to [${targetStatus}].`, "success");
    closeChallanDetailModal();
    renderChallanList();
}


// --- 5. STOCK LOGS MODULE ---
function renderStockLogsList() {
    const logs = getStockLogs();
    const body = document.getElementById("stock-logs-table-body");
    
    body.innerHTML = "";
    
    // Sort logs descending (latest logs at top)
    const sortedLogs = [...logs].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    if (sortedLogs.length === 0) {
        body.innerHTML = `<tr><td colspan="6" class="empty-state">No transaction logs in inventory ledger.</td></tr>`;
        return;
    }
    
    sortedLogs.forEach(log => {
        const tr = document.createElement("tr");
        const changeClass = log.type === "IN" ? "text-success" : "text-danger";
        const sign = log.type === "IN" ? "+" : "";
        const formattedDate = new Date(log.timestamp).toLocaleString();
        
        tr.innerHTML = `
            <td>${formattedDate}</td>
            <td>
                <strong>${log.productName}</strong><br>
                <code style="font-size:0.75rem;">${log.sku}</code>
            </td>
            <td class="font-semibold ${changeClass}">${sign}${log.qty} units</td>
            <td><span class="badge badge-${log.type === 'IN' ? 'success' : 'danger'}">${log.type}</span></td>
            <td>${log.reason}</td>
            <td><span class="badge badge-neutral">${log.user}</span></td>
        `;
        body.appendChild(tr);
    });
}
