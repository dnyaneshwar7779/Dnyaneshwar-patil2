import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../contexts/AuthContext';
import AdminLayout from '../../components/routing/AdminLayout';
import styles from '../../styles/AdminDashboard.module.css';
import { FaTimes, FaEye } from 'react-icons/fa';

const AdminDashboard = () => {
    const { admin } = useContext(AuthContext);
    const [stats, setStats] = useState({
        totalRevenue: 0,
        totalBookings: 0,
        activeBookings: 0,
        pendingCancels: 0
    });
    const [recentBookings, setRecentBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBooking, setSelectedBooking] = useState(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${admin.token}` } };
                
                // For simplicity, we fetch all bookings and calculate stats client-side here.
                // In production, build an aggregate `/api/dashboard` backend route
                const { data } = await axios.get('/api/bookings', config);
                
                let revenue = 0;
                let active = 0;
                let pending = 0;

                data.forEach(b => {
                    if(b.status === 'CONFIRMED' || b.status === 'CANCEL_REQUEST') {
                        revenue += Number(b.amount);
                    }
                    if(b.status === 'CONFIRMED') active++;
                    if(b.status === 'CANCEL_REQUEST') pending++;
                });

                setStats({
                    totalRevenue: revenue,
                    totalBookings: data.length,
                    activeBookings: active,
                    pendingCancels: pending
                });
                
                setRecentBookings(data.slice(0, 5)); // Show latest 5
                setLoading(false);
            } catch(err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, [admin.token]);

    if (loading) return <AdminLayout>Loading metrics...</AdminLayout>;

    return (
        <AdminLayout>
             <div className={styles.header}>
                 <h2>Dashboard Overview</h2>
                 <p>Monitoring {admin.role === 'SUPERADMIN' ? 'global platform' : 'hotel specific'} activity.</p>
             </div>

             <div className={styles.statsGrid}>
                  <div className={`${styles.statCard} glass-panel`}>
                       <h4>Total Revenue</h4>
                       <div className={styles.statValue}>${stats.totalRevenue.toLocaleString()}</div>
                  </div>
                  <div className={`${styles.statCard} glass-panel`}>
                       <h4>Total Reservations</h4>
                       <div className={styles.statValue}>{stats.totalBookings}</div>
                  </div>
                  <div className={`${styles.statCard} glass-panel`}>
                       <h4>Active Stays</h4>
                       <div className={styles.statValue}>{stats.activeBookings}</div>
                  </div>
                  <div className={`${styles.statCard} glass-panel`} style={{borderColor: stats.pendingCancels > 0 ? '#ff9500' : ''}}>
                       <h4>Pending Cancellations</h4>
                       <div className={styles.statValue} style={{color: stats.pendingCancels > 0 ? '#ff9500' : ''}}>
                           {stats.pendingCancels}
                       </div>
                  </div>
             </div>

             <div className={`${styles.recentTable} glass-panel`}>
                  <h3>Recent Transactions</h3>
                  <div className={styles.tableWrapper}>
                      <table>
                          <thead>
                              <tr>
                                  <th>ID</th>
                                  <th>User Email</th>
                                  <th>Hotel</th>
                                  <th>Amount</th>
                                  <th>Status</th>
                                  <th>Action</th>
                              </tr>
                          </thead>
                          <tbody>
                              {recentBookings.map(b => (
                                  <tr key={b.id} onClick={() => setSelectedBooking(b)} style={{cursor: 'pointer'}}>
                                      <td>{b.id.substring(0,8)}...</td>
                                      <td>{b.user?.email}</td>
                                      <td>{b.hotel?.name}</td>
                                      <td>${b.amount}</td>
                                      <td><span className={`${styles.statusBadge} ${styles[b.status.toLowerCase()]}`}>{b.status}</span></td>
                                      <td><FaEye style={{color: 'var(--gold-primary)'}} /></td>
                                  </tr>
                              ))}
                              {recentBookings.length === 0 && (
                                  <tr><td colSpan="6" style={{textAlign:'center'}}>No transactions recorded.</td></tr>
                              )}
                          </tbody>
                      </table>
                  </div>
             </div>

             {/* Booking Detail Modal */}
             {selectedBooking && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex',
                    justifyContent: 'center', alignItems: 'center'
                }}>
                    <div className="glass-panel" style={{width: '90%', maxWidth: '500px', padding: '2rem', position: 'relative'}}>
                        <button 
                            onClick={() => setSelectedBooking(null)}
                            style={{position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer'}}
                        >
                            <FaTimes />
                        </button>
                        <h3 style={{marginBottom: '1.5rem', color: 'var(--gold-primary)'}}>Booking Details</h3>
                        <div style={{display: 'grid', gap: '1rem', color: '#fff'}}>
                            <div><strong>Booking ID:</strong> {selectedBooking.id}</div>
                            <div><strong>Guest:</strong> {selectedBooking.user?.name} ({selectedBooking.user?.email})</div>
                            <div><strong>Hotel:</strong> {selectedBooking.hotel?.name}</div>
                            <div><strong>Room Type:</strong> {selectedBooking.room?.type}</div>
                            <div><strong>Stay Dates:</strong> {selectedBooking.checkIn} to {selectedBooking.checkOut}</div>
                            <div><strong>Guests:</strong> {selectedBooking.adults} Adults, {selectedBooking.children} Children</div>
                            <div><strong>Total Paid:</strong> ${selectedBooking.amount}</div>
                            <div><strong>Payment Status:</strong> {selectedBooking.paymentStatus}</div>
                            <div><strong>Booking Status:</strong> <span className={`${styles.statusBadge} ${styles[selectedBooking.status.toLowerCase()]}`}>{selectedBooking.status}</span></div>
                        </div>
                        <button className="gold-btn" style={{width: '100%', marginTop: '2rem'}} onClick={() => setSelectedBooking(null)}>Close</button>
                    </div>
                </div>
             )}
        </AdminLayout>
    );
};

export default AdminDashboard;
