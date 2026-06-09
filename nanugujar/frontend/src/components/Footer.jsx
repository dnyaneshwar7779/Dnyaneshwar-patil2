import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.brandColumn}>
          <h3>Luxe<span>Stays</span></h3>
          <p>
            Experience the pinnacle of luxury, exquisite comfort, and tailored premium car rentals at the world's most spectacular destinations.
          </p>
        </div>

        <div className={styles.linkColumn}>
          <h4>Services</h4>
          <ul>
            <li><Link to="/">Room Booking</Link></li>
            <li><Link to="/attractions">Scenic Attractions</Link></li>
            <li><Link to="/car-rental">Luxury Car Rental</Link></li>
          </ul>
        </div>

        <div className={styles.linkColumn}>
          <h4>Admin Portal</h4>
          <ul>
            <li><Link to="/admin/login">Management Access</Link></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={styles.copyright}>
          &copy; {currentYear} LuxeStays. All rights reserved.
        </div>
        <div className={styles.ownerBadge}>
          Owned & Developed by: <span className={styles.ownerName}>Dnyaneshawar Patil</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
