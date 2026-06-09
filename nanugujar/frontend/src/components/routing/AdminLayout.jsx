import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import axios from 'axios';
import styles from '../../styles/AdminLayout.module.css';
import { FaHotel, FaBed, FaMapMarkedAlt, FaClipboardList, FaCar, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa';

const AdminLayout = ({ children }) => {
    const { admin, logoutAdmin } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutAdmin();
        navigate('/admin/login');
    };

    if (!admin) return null;

    return (
        <div className={styles.adminContainer}>
            {/* Sidebar Navigation */}
            <aside className={`${styles.sidebar} glass-panel`}>
                <div className={styles.logo}>
                    Luxe<span>Admin</span>
                </div>
                
                <div className={styles.adminInfo}>
                     <div className={styles.avatar}>{admin.name.charAt(0)}</div>
                     <h4>{admin.name}</h4>
                     <span className={styles.roleBadge}>{admin.role}</span>
                </div>

                <ul className={styles.navMenu}>
                     <li><Link to="/admin/dashboard"><FaTachometerAlt /> Dashboard</Link></li>
                     <li><Link to="/admin/hotels"><FaHotel /> Manage Hotels</Link></li>
                     <li><Link to="/admin/rooms"><FaBed /> Manage Rooms</Link></li>
                     <li><Link to="/admin/bookings"><FaClipboardList /> Manage Bookings</Link></li>
                     
                     {/* SuperAdmin specific endpoints */}
                     {admin.role === 'SUPERADMIN' && (
                         <>
                            <li><Link to="/admin/car-rentals"><FaCar /> Car Rentals</Link></li>
                            <li><Link to="/admin/attractions"><FaMapMarkedAlt /> Attractions</Link></li>
                         </>
                     )}
                </ul>

                <div className={styles.logoutWrapper}>
                     <button className="outlined-btn" onClick={handleLogout}><FaSignOutAlt /> Sign Out</button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className={styles.mainContent}>
                 {children}
            </main>
        </div>
    );
};

export default AdminLayout;
