# LuxeStays - Hotel Booking & Car Rental Platform

LuxeStays is a premium web application for booking luxury hotels and renting cars, featuring a comprehensive admin dashboard for managing platform data.

## Tech Stack
- **Frontend**: React, Vite, CSS Modules.
- **Backend**: Node.js, Express, Sequelize ORM.
- **Database**: MySQL.

## Prerequisites
Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **MySQL Server**
- **npm** (comes with Node.js)

## Getting Started

### 1. Clone the Repository
```bash
git clone <repository_url>
cd "Shahrukh Patel Project"
```

### 2. Database Configuration
1. Open your MySQL terminal or GUI (like MySQL Workbench).
2. Create a new database:
   ```sql
   CREATE DATABASE hotel_booking_db;
   ```
3. In the root directory, create a `.env` file (if not present) and configure your database credentials:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=hotel_booking_db
   JWT_SECRET_USER=your_user_secret
   JWT_SECRET_ADMIN=your_admin_secret
   ```

### 3. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. **Seed the database** (mandatory for initial data like admin account and sample hotels):
   ```bash
   node seed.js
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```
   The backend will be running at `http://localhost:5000`.

### 4. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The application will be accessible at `http://localhost:5173`.

## Admin Portal

### Accessing the Dashboard
- **URL**: [http://localhost:5173/admin/login](http://localhost:5173/admin/login)
- **Email**: `admin@luxestays.com`
- **Password**: `admin123`

The Admin Dashboard allows you to:
- Manage Hotel details and images.
- Create and update Room types.
- View and manage User Bookings.
- Track Car Rentals.
- Manage local Attractions.

## Troubleshooting
- **Database Connection Error**: Ensure MySQL is running and your `.env` credentials match.
- **Proxy Error**: If the frontend cannot communicate with the backend, ensure the backend is running on port 5000.
