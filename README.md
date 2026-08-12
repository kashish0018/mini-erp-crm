# Apex Wholesale - Mini ERP + CRM Operations Portal

A sleek, modern, responsive, and high-fidelity single-page operations dashboard built using modern Vanilla HTML5, CSS3, and JavaScript.

This portal has been developed as a serverless frontend prototype using browser-based storage (`localStorage`) to execute transactional business logic, role-based access permissions, and stock movements. It is designed to be **instantly uploadable & deployable in under 1 minute** on platforms like Vercel, Netlify, or GitHub Pages.

---

## 🚀 Live Demo & Deployment
- **Deployment URL**: [Your Hosted Link Will Go Here]
- **Repository**: [Your GitHub Repository Link Will Go Here]

### Default Test Credentials
Use the buttons on the login card to log in automatically, or sign in manually with:
| Role | Username | Password | Access / Permissions |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin` | Full Read & Write Control across all panels. |
| **Sales** | `sales` | `sales` | Manage CRM, log follow-up notes, generate/confirm sales challans. |
| **Warehouse** | `warehouse` | `warehouse` | Manage product catalog, adjust stock manually (IN/OUT), view stock logs. |
| **Accounts** | `accounts` | `accounts` | Read-only audit access across all tabs. Cannot create/modify data. |

---

## 📦 Core Modules Implemented

### 1. Authentication & Role-Based Access Control (RBAC)
- Adaptive dashboard layout that toggles menu tabs, sidebar stats, actions buttons, and form inputs dynamically based on the active role.
- Prevents unauthorized actions (e.g. Sales user cannot adjust stock or modify product prices; Warehouse user cannot see CRM files or create challans; Accounts user is restricted to read-only audits).

### 2. Customer CRM Module
- Search/filter customers by name, business name, or status (Lead, Active, Inactive).
- Add or edit customer files (GSTIN validation, Customer Type segmenting).
- CRM Timeline: Open details page to inspect past follow-up logs and log new interactions (re-scheduling the next action date).

### 3. Product & Inventory Module
- Inventory ledger tracking current stock levels, SKUs, categories, and warehouse storage locations.
- **Stock Alert Threshold**: Auto-tags products with "Low Stock Alert" if quantity drops below minimum alert level.
- **Stock Movement Log**: Manual adjustments enforce standard reasoning tags (e.g., Damaged Write-off, Restock) and log an audit trail showing the quantity delta, operator user, and timestamp.

### 4. Sales Challan Module
- Sales users can add multiple product rows to a challan.
- **Transactional Stock Rules**:
  - Validates stock availability in real-time. If stock is insufficient, the system returns a validation error and blocks confirmation.
  - Generates auto-sequential unique Challan Numbers (e.g. `CH-XXXXXXXX`).
  - Saves in **Draft** or **Confirmed** status. Confirming a challan immediately decrements product inventory.
  - Stores a historical *snapshot* of products (capturing current price and details independent of future product price edits).
  - Can **Cancel** confirmed challans, which triggers a stock reversal (adds products back into the warehouse and registers an IN log).

---

## 🛠️ Architecture & Tech Stack
- **Frontend Core**: Semantic HTML5, Vanilla JavaScript (ES6+), custom CSS3 with variables (CSS Glassmorphism & dark/light theme toggle).
- **Client-Side DB**: LocalStorage API to persist data across page reloads. Seeds initial sample products, stock logs, customers, and challans on first launch.
- **Styling & Aesthetics**: Dynamic animations, Outfit font, clean alert warning banners, and custom interactive dashboard metrics.

---

## 🚚 Instant Deployment (Vercel / Netlify)

### Option A: Netlify Drop (Fastest - 30 seconds)
1. Open your browser and go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the portal project folder containing `index.html`, `index.css`, and `app.js` directly onto the upload box.
3. Your web portal is instantly live! Copy the link and submit it.

### Option B: Vercel Deploy (GitHub - 1 minute)
1. Push this folder to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and log in.
3. Click **Add New Project**, import your GitHub repository, and click **Deploy** (No build command required).

---

## 💡 System Assumptions & Limitations
- **Server Connection**: There is no live backend server or PostgreSQL database integrated; all CRUD operations are routed via `localStorage`.
- **Session Tokens**: Authentication uses simulated session objects in `sessionStorage` instead of cryptographically signed JWT cookies.
- **Product Images**: Product image uploads are mocked; we have bypassed AWS S3 integration.
- **Concurrency**: Since storage is local to the browser, data is isolated per browser instance.
