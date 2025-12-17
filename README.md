# Simple POS System

A lightweight Point of Sale (POS) system featuring a Sales Screen for processing transactions and a Real-time Order Display that updates instantly using SignalR.

**Stack:**
- **Frontend:** React (Vite)
- **Backend:** ASP.NET Core Web API
- **Real-time:** SignalR

---

## 🚀 How to Run Locally

### 1. Backend (ASP.NET Core)
1. Navigate to the backend directory:
   ```bash
   cd PosBackend
   ```
2. Run the application:
   ```bash
   dotnet run
   ```
   - The API will start at: `http://localhost:5209`
   - Swagger Documentation: `http://localhost:5209/swagger`

### 2. Frontend (React)
1. Navigate to the frontend directory:
   ```bash
   cd PosFrontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   - Access the app at: `http://localhost:5173`

---

## 🐳 How to Run with Docker

The project includes a `docker-compose.yml` file to orchestrate both services easily.

1. Ensure Docker Desktop is running.
2. From the root directory, build and start the containers:
   ```bash
   docker-compose up --build
   ```
3. Access the services:
   - **Frontend:** `http://localhost:5173`
   - **Backend API:** `http://localhost:5209/swagger`

To stop the containers, press `Ctrl+C` or run:
```bash
docker-compose down
```
