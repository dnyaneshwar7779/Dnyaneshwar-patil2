import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import styles from '../../styles/CarRental.module.css';
import Footer from '../../components/Footer';

const CarRental = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Form State
    const [selectedBooking, setSelectedBooking] = useState('');
    const [rentalDetails, setRentalDetails] = useState({
        pickupLocation: '',
        pickupDate: '',
        pickupTime: '',
        dropoffLocation: '',
        dropoffDate: '',
        dropoffTime: '',
        carType: 'Luxury Sedan'
    });
    
    useEffect(() => {
         if (!user) {
              navigate('/login');
              return;
         }

         const fetchBookings = async () => {
             try {
                 const config = { headers: { Authorization: `Bearer ${user.token}` } };
                 const { data } = await axios.get('/api/bookings/mybookings', config);
                 // Only allow renting cars for confirmed future bookings
                 const validBookings = data.filter(b => b.status === 'CONFIRMED' && !b.carRental);
                 setBookings(validBookings);
                 setLoading(false);
             } catch(err) {
                 console.error(err);
                 setLoading(false);
             }
         };
         fetchBookings();
    }, [user, navigate]);

    const handleChange = (e) => {
        setRentalDetails({ ...rentalDetails, [e.target.name]: e.target.value });
    };

    const handleCarBooking = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('/api/car-rentals', {
                bookingId: selectedBooking,
                ...rentalDetails
            }, config);

            alert('Car rental request confirmed!');
            navigate('/dashboard');
        } catch(err) {
            alert(err.response?.data?.message || 'Failed to book car');
        }
    };

    if (loading) return <div className={styles.container}><Navbar /><p>Loading available hotel connections...</p></div>;

    return (
        <>
            <Navbar />
            <div className={styles.container}>
                <div className={`${styles.rentalBox} glass-panel`}>
                    <h2>Chauffeur & Car Rental</h2>
                    <p>Enhance your Luxury Stay with seamless transportation.</p>

                    {bookings.length === 0 ? (
                        <div className={styles.noBookings}>
                            <p>You need an active, confirmed Hotel Booking without an existing car rental to request our Chauffeur Services.</p>
                            <button className="outlined-btn" onClick={() => navigate('/')}>Find a Hotel</button>
                        </div>
                    ) : (
                        <form onSubmit={handleCarBooking} className={styles.formGrid}>
                            <div className={styles.fullWidth}>
                                <label>Link to Hotel Reservation</label>
                                <select value={selectedBooking} onChange={(e) => setSelectedBooking(e.target.value)} required>
                                    <option value="" disabled>Select your upcoming stay</option>
                                    {bookings.map(b => (
                                        <option key={b.id} value={b.id}>
                                            {b.hotel?.name} ({b.checkIn} to {b.checkOut})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className={styles.inputGroup}>
                                <label>Pickup Location</label>
                                <input type="text" name="pickupLocation" value={rentalDetails.pickupLocation} onChange={handleChange} placeholder="Airport, Address, or Hotel" required />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Drop-off Location</label>
                                <input type="text" name="dropoffLocation" value={rentalDetails.dropoffLocation} onChange={handleChange} placeholder="Airport, Address, or Hotel" required />
                            </div>

                            <div className={styles.inputGroup}>
                                <label>Pickup Date</label>
                                <input type="date" name="pickupDate" value={rentalDetails.pickupDate} onChange={handleChange} required />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Pickup Time</label>
                                <input type="time" name="pickupTime" value={rentalDetails.pickupTime} onChange={handleChange} required />
                            </div>

                            <div className={styles.inputGroup}>
                                <label>Drop-off Date</label>
                                <input type="date" name="dropoffDate" value={rentalDetails.dropoffDate} onChange={handleChange} required />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Drop-off Time</label>
                                <input type="time" name="dropoffTime" value={rentalDetails.dropoffTime} onChange={handleChange} required />
                            </div>

                            <div className={styles.fullWidth}>
                                <label>Vehicle Class</label>
                                <select name="carType" value={rentalDetails.carType} onChange={handleChange}>
                                    <option value="Luxury Sedan">Luxury Sedan</option>
                                    <option value="Premium SUV">Premium SUV</option>
                                    <option value="Limousine">Stretch Limousine</option>
                                </select>
                            </div>

                            <div className={styles.submitArea}>
                                <button type="submit" className="gold-btn" style={{width: '100%'}}>Request Vehicle</button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default CarRental;
