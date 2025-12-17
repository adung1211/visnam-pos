# CoffeePOS - Simple Point of Sale System

A clean and modern Point of Sale (POS) system built with **React** and **ASP.NET Core**.

## Features

- **POS Screen:** 
  - Browse products with images and prices.
  - Interactive shopping cart with quantity management.
  - Real-time total calculation.
  - Checkout flow with success notifications.
- **Real-time Order History:**
  - Live list of orders.
  - Automatic updates using **SignalR** (no page reload required).
- **Responsive UI:** Built with React-Bootstrap and Lucide Icons for a professional look and feel.

## Tech Stack

- **Frontend:** React 19, Vite, Axios, SignalR Client, Bootstrap.
- **Backend:** ASP.NET Core Web API, SignalR Hub.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0) (for the backend)
- [Docker](https://www.docker.com/) (optional, for containerization)

### Running the Frontend

1. Navigate to the `PosFrontend` directory:
   ```bash
   cd PosFrontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser at `http://localhost:5173`.

### Running the Backend

1. Navigate to the backend project directory.
2. Ensure CORS is configured in `Program.cs` to allow `http://localhost:5173`.
3. Run the application:
   ```bash
   dotnet run
   ```

## Docker Support

To run the frontend in a container:

```bash
docker build -t pos-frontend .
docker run -p 5173:5173 pos-frontend
```

## Backend API Endpoints

- `GET /api/products`: Retrieve product list.
- `GET /api/orders`: Retrieve order history.
- `POST /api/orders`: Create a new order.
- `/orderHub`: SignalR Hub for real-time updates.