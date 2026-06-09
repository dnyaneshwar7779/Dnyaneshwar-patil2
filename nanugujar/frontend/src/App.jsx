import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Global
import Navbar from './components/Navbar';
import PrivateRouteUser from './components/routing/PrivateRouteUser';
import PrivateRouteAdmin from './components/routing/PrivateRouteAdmin';
import { ThemeProvider } from './contexts/ThemeContext';

// User Pages
import Home from './pages/user/Home';
import Login from './pages/user/Login';
import Register from './pages/user/Register';
import HotelSearch from './pages/user/HotelSearch';
import HotelDetails from './pages/user/HotelDetails';
import Payment from './pages/user/Payment';
import UserDashboard from './pages/user/UserDashboard';
import CarRental from './pages/user/CarRental';
import Attractions from './pages/user/Attractions';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageBookings from './pages/admin/ManageBookings';
import ManageHotels from './pages/admin/ManageHotels';
import ManageRooms from './pages/admin/ManageRooms';
import AdminCarRentals from './pages/admin/AdminCarRentals';
import AdminAttractions from './pages/admin/AdminAttractions';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="app-container">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/hotels/search" element={<HotelSearch />} />
            <Route path="/hotels/:id" element={<HotelDetails />} />
            <Route path="/attractions" element={<Attractions />} />

            {/* Protected User Routes */}
            <Route element={<PrivateRouteUser />}>
                <Route path="/dashboard" element={<UserDashboard />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/car-rental" element={<CarRental />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route element={<PrivateRouteAdmin />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/bookings" element={<ManageBookings />} />
                <Route path="/admin/hotels" element={<ManageHotels />} />
                <Route path="/admin/rooms" element={<ManageRooms />} />
                <Route path="/admin/car-rentals" element={<AdminCarRentals />} />
                <Route path="/admin/attractions" element={<AdminAttractions />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
