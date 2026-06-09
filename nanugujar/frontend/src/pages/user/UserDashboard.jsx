import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../contexts/AuthContext';
import Navbar from '../../components/Navbar';
import styles from '../../styles/Dashboard.module.css';
import Footer from '../../components/Footer';

const UserDashboard = () => {
    const { user, loginUser } = useContext(AuthContext);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    // Profile Edit States
    const [editMode, setEditMode] = useState(false);
    const [profileName, setProfileName] = useState(user.name);
    const [profilePhone, setProfilePhone] = useState(user.phone || '');

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('/api/bookings/mybookings', config);
                setBookings(data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchBookings();
    }, [user.token]);

    const handleCancelRequest = async (id) => {
        if(window.confirm('Are you sure you want to request cancellation for this booking?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                await axios.put(`/api/bookings/${id}/cancel-request`, {}, config);
                
                // Optimistically update the local state without refetching all
                setBookings(bookings.map(b => b.id === id ? { ...b, status: 'CANCEL_REQUEST' } : b));
            } catch (err) {
                alert(err.response?.data?.message || 'Error requesting cancellation');
            }
        }
    };

    const handleProfileUpdate = async (e) => {
         e.preventDefault();
         try {
             const config = { headers: { Authorization: `Bearer ${user.token}` } };
             const { data } = await axios.put('/api/users/profile', { name: profileName, phone: profilePhone }, config);
             loginUser(data); // update Context state
             setEditMode(false);
             alert('Profile updated successfully!');
         } catch (err) {
             alert(err.response?.data?.message || 'Update failed');
         }
    };

    return (
        <>
            <Navbar />
            <div className={styles.dashboardContainer}>
                 <div className={styles.sidebar}>
                     <div className={`${styles.profileCard} glass-panel`}>
                          <div className={styles.avatar}>{user.name.charAt(0).toUpperCase()}</div>
                          
                          {editMode ? (
                              <form onSubmit={handleProfileUpdate} className={styles.editForm}>
                                  <input type="text" value={profileName} onChange={e=>setProfileName(e.target.value)} required />
                                  <input type="text" value={profilePhone} onChange={e=>setProfilePhone(e.target.value)} placeholder="Phone" />
                                  <div className={styles.editBtns}>
                                      <button type="submit" className="gold-btn">Save</button>
                                      <button type="button" className="outlined-btn" onClick={() => setEditMode(false)}>Cancel</button>
                                  </div>
                              </form>
                          ) : (
                              <>
                                <h3>{user.name}</h3>
                                <p>{user.email}</p>
                                <p>{user.phone}</p>
                                <button className="outlined-btn" style={{marginTop:'1rem', width:'100%'}} onClick={() => setEditMode(true)}>Edit Profile</button>
                              </>
                          )}
                     </div>
                 </div>

                 <div className={styles.mainContent}>
                      <h2>My Bookings</h2>
                      {loading ? <p>Loading your reservations...</p> : bookings.length === 0 ? (
                          <div className={`${styles.emptyState} glass-panel`}>
                              <p>You have no active reservations.</p>
                          </div>
                      ) : (
                          <div className={styles.bookingsList}>
                               {bookings.map(booking => (
                                   <div key={booking.id} className={`${styles.bookingItem} glass-panel`}>
                                        <div className={styles.bookingHeader}>
                                             <div className={styles.hotelInfo}>
                                                 <h3>{booking.hotel?.name || 'Hotel'}</h3>
                                                 <span>{booking.hotel?.location || 'Unknown Location'}</span>
                                             </div>
                                             <div className={`${styles.statusBadge} ${styles[booking.status.toLowerCase()]}`}>
                                                 {booking.status.replace('_', ' ')}
                                             </div>
                                        </div>
                                        
                                        <div className={styles.bookingBody}>
                                             <div className={styles.detailItem}>
                                                 <label>Room Type</label>
                                                 <p>{booking.room?.type || 'Standard Room'}</p>
                                             </div>
                                             <div className={styles.detailItem}>
                                                 <label>Check In</label>
                                                 <p>{booking.checkIn}</p>
                                             </div>
                                             <div className={styles.detailItem}>
                                                 <label>Check Out</label>
                                                 <p>{booking.checkOut}</p>
                                             </div>
                                             <div className={styles.detailItem}>
                                                 <label>Total Paid</label>
                                                 <p className={styles.priceHighlight}>${booking.amount}</p>
                                             </div>
                                        </div>

                                        {booking.status === 'CONFIRMED' && (
                                            <div className={styles.bookingActions}>
                                                <button className="outlined-btn" style={{borderColor:'#ff3b30', color:'#ff3b30'}} onClick={() => handleCancelRequest(booking.id)}>
                                                    Request Cancellation
                                                </button>
                                            </div>
                                        )}
                                   </div>
                               ))}
                          </div>
                      )}
                 </div>
            </div>
            <Footer />
        </>
    );
};

export default UserDashboard;
