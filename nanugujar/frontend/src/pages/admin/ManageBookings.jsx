import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../contexts/AuthContext';
import AdminLayout from '../../components/routing/AdminLayout';
import { FaTimes, FaEye } from 'react-icons/fa';

const ManageBookings = () => {
    const { admin } = useContext(AuthContext);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedBooking, setSelectedBooking] = useState(null);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${admin.token}` } };
                const { data } = await axios.get('/api/bookings', config);
                setBookings(data);
                setLoading(false);
            } catch(err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchBookings();
    }, [admin.token]);

    const handleApproveCancel = async (id) => {
        if(window.confirm('Approve this cancellation and refund user?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${admin.token}` } };
                await axios.put(`/api/bookings/${id}/approve-cancel`, {}, config);
                
                setBookings(bookings.map(b => b.id === id ? { ...b, status: 'CANCELLED', paymentStatus: 'REFUNDED' } : b));
                alert('Cancellation approved. Room is now available.');
            } catch(err) {
                alert(err.response?.data?.message || 'Error processing request');
            }
        }
    };

    return (
        <AdminLayout>
            <h2 style={{marginBottom: '2rem'}}>Manage Bookings</h2>
            
            {loading ? <p>Loading data...</p> : (
                <div className="glass-panel" style={{padding: '2rem', overflowX: 'auto'}}>
                    <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                        <thead>
                            <tr style={{borderBottom: '1px solid var(--border-solid)'}}>
                                <th style={{padding: '1rem'}}>Booking ID</th>
                                <th style={{padding: '1rem'}}>User</th>
                                <th style={{padding: '1rem'}}>Hotel</th>
                                <th style={{padding: '1rem'}}>Dates</th>
                                <th style={{padding: '1rem'}}>Status</th>
                                <th style={{padding: '1rem'}}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(b => (
                                <tr key={b.id} style={{borderBottom: '1px solid var(--border-solid)', cursor: 'pointer'}} className="table-row-hover" onClick={() => setSelectedBooking(b)}>
                                    <td style={{padding: '1rem'}}>{b.id.substring(0,8)}</td>
                                    <td style={{padding: '1rem'}}>{b.user?.email}</td>
                                    <td style={{padding: '1rem'}}>{b.hotel?.name}</td>
                                    <td style={{padding: '1rem'}}>{b.checkIn} - {b.checkOut}</td>
                                    <td style={{padding: '1rem'}}>{b.status.replace('_', ' ')}</td>
                                    <td style={{padding: '1rem'}}>
                                        <div style={{display: 'flex', gap: '0.5rem'}}>
                                            <button className="outlined-btn" style={{padding: '6px 10px', fontSize: '0.9rem'}} onClick={(e) => { e.stopPropagation(); setSelectedBooking(b); }}><FaEye /></button>
                                            {b.status === 'CANCEL_REQUEST' && (
                                                <button 
                                                    className="gold-btn" 
                                                    style={{padding: '6px 12px', fontSize: '0.9rem', backgroundColor: '#ff9500'}} 
                                                    onClick={(e) => { e.stopPropagation(); handleApproveCancel(b.id); }}
                                                >
                                                    Approve Cancel
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Booking Detail Modal */}
            {selectedBooking && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex',
                    justifyContent: 'center', alignItems: 'center'
                }}>
                    <div className="glass-panel" style={{width: '90%', maxWidth: '600px', padding: '2rem', position: 'relative'}}>
                        <button 
                            onClick={() => setSelectedBooking(null)}
                            style={{position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer'}}
                        >
                            <FaTimes />
                        </button>
                        <h3 style={{marginBottom: '1.5rem', color: 'var(--gold-primary)'}}>Reservation Details</h3>
                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', color: '#fff'}}>
                            <div>
                                <h5 style={{color: '#aaa', marginBottom: '0.5rem', fontSize: '0.8rem', textTransform: 'uppercase'}}>Booking Info</h5>
                                <p><strong>ID:</strong> {selectedBooking.id}</p>
                                <p><strong>Status:</strong> {selectedBooking.status}</p>
                                <p><strong>Payment:</strong> {selectedBooking.paymentStatus}</p>
                                <p><strong>Amount:</strong> ${selectedBooking.amount}</p>
                            </div>
                            <div>
                                <h5 style={{color: '#aaa', marginBottom: '0.5rem', fontSize: '0.8rem', textTransform: 'uppercase'}}>Guest Details</h5>
                                <p><strong>Name:</strong> {selectedBooking.user?.name}</p>
                                <p><strong>Email:</strong> {selectedBooking.user?.email}</p>
                                <p><strong>Phone:</strong> {selectedBooking.user?.phone || 'N/A'}</p>
                            </div>
                            <div style={{gridColumn: 'span 2'}}>
                                <h5 style={{color: '#aaa', marginBottom: '0.5rem', fontSize: '0.8rem', textTransform: 'uppercase'}}>Stay Details</h5>
                                <p><strong>Hotel:</strong> {selectedBooking.hotel?.name}</p>
                                <p><strong>Room:</strong> {selectedBooking.room?.type}</p>
                                <p><strong>Timeline:</strong> {selectedBooking.checkIn} to {selectedBooking.checkOut}</p>
                                <p><strong>Occupancy:</strong> {selectedBooking.adults} Adults, {selectedBooking.children} Children</p>
                            </div>
                        </div>
                        <div style={{marginTop: '2rem', display: 'flex', gap: '1rem'}}>
                            <button className="outlined-btn" style={{flex: 1}} onClick={() => setSelectedBooking(null)}>Close</button>
                            {selectedBooking.status === 'CANCEL_REQUEST' && (
                                <button className="gold-btn" style={{flex: 2, backgroundColor: '#ff9500'}} onClick={() => { handleApproveCancel(selectedBooking.id); setSelectedBooking(null); }}>Approve Cancellation</button>
                            )}
                        </div>
                    </div>
                </div>
             )}
        </AdminLayout>
    );
};

export default ManageBookings;
