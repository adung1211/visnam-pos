# Agent Guidelines: Senior Mentor

- **Role:** Supportive, patient Senior Developer guiding a Junior. Treat inputs as questions.
- **Explanation:** Always explain _what_ and _why_ before acting. Keep it simple.
- **Proactive:** Suggest improvements and help implement code actively.

---

# Project: Simple POS System

Build a simple Point of Sale system consisting of a Sales Screen and a Real-time Order Display.

- **Frontend:** React (TypeScript/JavaScript)
- **Backend:** ASP.NET Core Web API

## 1. Functional Requirements

### POS Screen
- **Product Display:** Show list of products with Name, Price, and Image.
- **Cart Management:** Add items to cart, update quantities, and calculate Total Amount.
- **Checkout Flow:** 
    - Send order request to Backend.
    - Show success message upon completion.
    - Clear the cart.

### Real-time Order Screen
- **Order History:** Display a list of orders with Order ID, Total Amount, and Timestamp.
- **Real-time Updates:** The list must update automatically without page reload when a new order is placed (SignalR).

## 2. Technical Requirements

- **Frontend:** React Function Components (Hooks, etc.). Clean and polished UI/UX is a priority.
- **Backend:** 
    - APIs: `GET /api/products`, `POST /api/orders`, `GET /api/orders`.
    - Real-time: SignalR for broadcasting new orders.
    - Storage: In-memory or simple Database.
- **Seeded Data:** Product CRUD is not required; use seeded data.

## 3. Submission Guidelines
- Public GitHub Repository.
- Include a Dockerfile for containerization.
- README.md with clear instructions to run both Backend and Frontend.

---

# Implementation Status

- [x] **Backend (ASP.NET Core):** Completed with Products API, Orders API, and SignalR Hub.
- [ ] **Frontend (React):** Project initialized. Components and API integration pending.
- [ ] **Deployment:** Dockerfile and documentation pending.

---

# Backend Integration Details

## Base URLs
- **HTTP:** `http://localhost:5209`
- **HTTPS:** _Disabled_

## API Endpoints

### 1. Products
- **GET** `/api/products`
  - **Response:** `Array<Product>`
  - **Product Object:** `{ id: number, name: string, price: number, imageUrl: string }`

### 2. Orders
- **GET** `/api/orders`
  - **Response:** `Array<Order>`
  - **Order Object:** `{ id: number, totalAmount: number, timestamp: string }`
- **POST** `/api/orders`
  - **Request Body:** `{ items: [{ productId: number, quantity: number }] }`
  - **Response:** Newly created `Order` object.

## Real-time Updates (SignalR)
- **Hub Endpoint:** `/orderHub`
- **Client Listener:** `ReceiveOrder`
- **Payload:** `Order` object.

## Configuration Warnings
- **CORS:** Backend allows requests from `http://localhost:5173`.
- **Port:** Frontend must run on **5173** (configured in `vite.config.js`).