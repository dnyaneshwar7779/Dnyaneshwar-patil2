import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { ThemeContext } from '../contexts/ThemeContext';
import styles from '../styles/Navbar.module.css';
import { FaUserCircle, FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';

const Navbar = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <nav className={`${styles.navbar} glass-panel`}>
      <div className={styles.logo}>
        <Link to="/">Luxe<span>Stays</span></Link>
      </div>

      <div className={styles.menuIcon} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
        <li><Link to="/" onClick={() => setIsOpen(false)}>Room Booking</Link></li>
        <li><Link to="/attractions" onClick={() => setIsOpen(false)}>Attractions</Link></li>
        <li><Link to="/car-rental" onClick={() => setIsOpen(false)}>Car Rental</Link></li>
        
        <li>
          <button className={styles.themeToggle} onClick={toggleTheme} title={isDark ? 'Light Mode' : 'Dark Mode'}>
            {isDark ? <FaSun /> : <FaMoon />}
          </button>
        </li>
        
        {user ? (
          <>
             <li><Link to="/dashboard" onClick={() => setIsOpen(false)} className={styles.profileBtn}><FaUserCircle /> Profile</Link></li>
             <li><button className="outlined-btn" onClick={handleLogout}>Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login" onClick={() => setIsOpen(false)} className="outlined-btn">Login</Link></li>
            <li><Link to="/register" onClick={() => setIsOpen(false)} className="gold-btn">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
