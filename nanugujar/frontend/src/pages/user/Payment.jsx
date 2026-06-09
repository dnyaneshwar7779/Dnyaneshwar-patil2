import React, { useState, useContext, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../contexts/AuthContext';
import Navbar from '../../components/Navbar';
import styles from '../../styles/Payment.module.css';
import Footer from '../../components/Footer';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    // Get room & hotel facts passed from the previous page
    const { hotelId, roomId, hotelName } = location.state || {};

    const [bookingDetails, setBookingDetails] = useState({
        checkIn: '',
        checkOut: '',
        adults: 1,
        children: 0,
        amount: 850 // Mock static total amount for simplification
    });
    
    const [cardDetails, setCardDetails] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!hotelId || !roomId) {
            navigate('/'); // Redirect if accessed directly without selecting a room
        }
    }, [hotelId, roomId, navigate]);

    const handleChange = (e) => {
        setBookingDetails({ ...bookingDetails, [e.target.name]: e.target.value });
    };

    const handlePayment = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                }
            };
            
            // Assuming successful frontend mock verification of cardDetails
            await axios.post('/api/bookings', {
                hotelId,
                roomId,
                ...bookingDetails
            }, config);

            setLoading(false);
            navigate('/dashboard'); // Go to User profile / bookings dashboard
        } catch (err) {
            setError(err.response?.data?.message || 'Payment Failed');
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />
            <div className={styles.paymentContainer}>
                 <div className={`${styles.checkoutBox} glass-panel`}>
                      <h2>Secure Checkout</h2>
                      <p className={styles.subtitle}>Complete your reservation for {hotelName}</p>
                      
                      {error && <div className="errorMsg" style={{color: '#ff3b30', background: 'rgba(255,59,48,0.1)', padding:'10px', marginBottom: '1rem'}}>{error}</div>}

                      <form onSubmit={handlePayment} className={styles.paymentForm}>
                           <div className={styles.formSection}>
                               <h3>Stay Details</h3>
                               <div className={styles.inputRow}>
                                    <div className={styles.inputGroup}>
                                        <label>Check In</label>
                                        <input type="date" name="checkIn" value={bookingDetails.checkIn} onChange={handleChange} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Check Out</label>
                                        <input type="date" name="checkOut" value={bookingDetails.checkOut} onChange={handleChange} required />
                                    </div>
                               </div>
                               <div className={styles.inputRow}>
                                    <div className={styles.inputGroup}>
                                        <label>Adults</label>
                                        <input type="number" min="1" name="adults" value={bookingDetails.adults} onChange={handleChange} required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <label>Children</label>
                                        <input type="number" min="0" name="children" value={bookingDetails.children} onChange={handleChange} required />
                                    </div>
                               </div>
                           </div>

                           <div className={styles.formSection}>
                                <h3>Payment Information</h3>
                                <div className={styles.inputGroup}>
                                    <label>Card Number</label>
                                    <input type="text" placeholder="XXXX XXXX XXXX XXXX" value={cardDetails} onChange={(e) => setCardDetails(e.target.value)} required />
                                </div>
                                <div className={styles.inputRow}>
                                     <div className={styles.inputGroup}>
                                        <label>Expiry Date</label>
                                        <input type="text" placeholder="MM/YY" required />
                                     </div>
                                     <div className={styles.inputGroup}>
                                        <label>CVV</label>
                                        <input type="password" placeholder="123" required maxLength="4" />
                                     </div>
                                </div>
                           </div>

                           <div className={styles.totalSection}>
                                <span>Total Amount:</span>
                                <span>${bookingDetails.amount}</span>
                           </div>

                           <button type="submit" className="gold-btn" disabled={loading} style={{width:'100%', padding: '15px', fontSize: '1.1rem'}}>
                                {loading ? 'Processing...' : 'Confirm & Pay'}
                           </button>
                      </form>
                 </div>
            </div>
            <Footer />
        </>
    );
};

export default Payment;
