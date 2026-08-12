# API Documentation - Mini ERP + CRM Operations Portal

This document outlines the REST API endpoints simulated client-side using `localStorage` state transitions.

---

## 🔑 1. Authentication & Session API

### User Login
Authenticates users and returns the user scope/role.
- **Endpoint**: `POST /auth/login`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "username": "sales",
    "password": "sales"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "user": {
      "name": "Kabir Mehta",
      "role": "Sales"
    }
  }
  ```
- **Error Response (401 Unauthorized)**:
  ```json
  {
    "status": "error",
    "message": "Invalid username or password credentials."
  }
  ```

---

## 👥 2. Customer CRM API

### Fetch Customers
Returns list of registered customers.
- **Endpoint**: `GET /customers`
- **Query Parameters**:
  - `query` (optional): Filter by customer name, business name, or email.
  - `status` (optional): Filter by `Lead`, `Active`, or `Inactive`.
- **Success Response (200 OK)**:
  ```json
  [
    {
      "id": "CUST-101",
      "name": "Rajesh Kumar",
      "businessName": "RK Distributors Ltd",
      "phone": "9876543210",
      "email": "rajesh@rkdistributors.com",
      "gst": "27AAAAA1111A1Z1",
      "type": "Distributor",
      "status": "Active",
      "followupDate": "2026-08-18",
      "address": "Vashi, Navi Mumbai, MH - 400703",
      "notes": "Preferred logistics supplier.",
      "followups": []
    }
  ]
  ```

### Add Customer
Registers a new customer profile.
- **Endpoint**: `POST /customers`
- **Request Body**:
  ```json
  {
    "name": "Amit Patel",
    "businessName": "Patel Traders",
    "phone": "9998887776",
    "email": "amit@pateltraders.com",
    "gst": "24ABCDE1234F1Z9",
    "type": "Wholesale",
    "status": "Active",
    "followupDate": "2026-08-20",
    "address": "Katargam, Surat, GJ",
    "notes": "Inquiring about bulk wheat supply."
  }
  ```
- **Success Response (201 Created)**:
  ```json
  {
    "id": "CUST-104",
    "status": "success",
    "message": "New customer registered successfully."
  }
  ```

### Log CRM Follow-Up Note
Appends a new interaction log to the customer history timeline and schedules the next follow-up.
- **Endpoint**: `POST /customers/:id/followups`
- **Request Body**:
  ```json
  {
    "date": "2026-08-12",
    "text": "Discussed quotes. Client requested sample shipping tomorrow.",
    "loggedBy": "Kabir Mehta",
    "nextFollowupDate": "2026-08-15"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "message": "CRM follow-up logs updated successfully."
  }
  ```

---

## 📦 3. Product & Inventory API

### Fetch Products
Lists all inventory items with current warehouse stock levels.
- **Endpoint**: `GET /products`
- **Query Parameters**:
  - `status` (optional): `LOW` to filter items that are below the minimum stock alert threshold.
- **Success Response (200 OK)**:
  ```json
  [
    {
      "id": "PROD-202",
      "name": "Refined Sunflower Oil 1L Bottle",
      "sku": "OL-SUN-RF1",
      "category": "Edible Oils",
      "price": 145.00,
      "stock": 12,
      "minStockAlert": 30,
      "location": "Aisle 4, Rack C"
    }
  ]
  ```

### Record Stock Adjustment (Ledger)
Increments or decrements inventory levels manually and registers an entry in the transaction log ledger.
- **Endpoint**: `POST /products/:id/stock-adjustment`
- **Request Body**:
  ```json
  {
    "qty": 50,
    "type": "IN",
    "reason": "Restock / Purchase Inward",
    "user": "Vikram Rathore"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "newStock": 62,
    "message": "Inventory stock updated."
  }
  ```

---

## 📄 4. Sales Challan API

### Generate Sales Challan
Creates a new sales challan (Draft or Confirmed).
- **Endpoint**: `POST /challans`
- **Request Body**:
  ```json
  {
    "customerId": "CUST-101",
    "status": "Confirmed",
    "products": [
      {
        "id": "PROD-201",
        "name": "Premium Basmati Rice 5kg Bag",
        "sku": "BR-BAS-PR5",
        "price": 499.00,
        "qty": 5,
        "total": 2495.00
      }
    ]
  }
  ```
- **Success Response (201 Created)**:
  ```json
  {
    "status": "success",
    "challanNum": "CH-12345678",
    "message": "Sales Challan generated as Confirmed. Stock decremented."
  }
  ```
- **Error Response (400 Bad Request)**:
  ```json
  {
    "status": "error",
    "message": "Insufficient Stock! Product 'Premium Basmati Rice' only has 2 units remaining."
  }
  ```

### Cancel Challan (Stock Reversal)
Cancels a challan. If the challan was previously `Confirmed`, cancels the dispatch and automatically restocks all items back into the inventory.
- **Endpoint**: `PUT /challans/:id/status`
- **Request Body**:
  ```json
  {
    "status": "Cancelled"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "status": "success",
    "message": "Challan status updated to Cancelled. Inventory stock levels restored."
  }
  ```
