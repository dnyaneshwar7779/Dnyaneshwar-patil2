import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../contexts/AuthContext';
import AdminLayout from '../../components/routing/AdminLayout';
import { FaTimes, FaEye } from 'react-icons/fa';

const AdminCarRentals = () => {
    const { admin } = useContext(AuthContext);
    const [rentals, setRentals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedRental, setSelectedRental] = useState(null);

    useEffect(() => {
        const fetchRentals = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${admin.token}` } };
                const { data } = await axios.get('/api/car-rentals', config);
                setRentals(data);
                setLoading(false);
            } catch(err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchRentals();
    }, [admin.token]);

    return (
        <AdminLayout>
            <h2 style={{marginBottom: '2rem'}}>Manage Car Rentals</h2>
            
            {loading ? <p>Loading data...</p> : (
                <div className="glass-panel" style={{padding: '2rem', overflowX: 'auto'}}>
                    <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                        <thead>
                            <tr style={{borderBottom: '1px solid var(--border-solid)'}}>
                                <th style={{padding: '1rem'}}>ID</th>
                                <th style={{padding: '1rem'}}>Booking</th>
                                <th style={{padding: '1rem'}}>Pickup</th>
                                <th style={{padding: '1rem'}}>Dropoff</th>
                                <th style={{padding: '1rem'}}>Car Type</th>
                                <th style={{padding: '1rem'}}>Status</th>
                                <th style={{padding: '1rem'}}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rentals.map(r => (
                                <tr key={r.id} style={{borderBottom: '1px solid var(--border-solid)', cursor: 'pointer'}} className="table-row-hover" onClick={() => setSelectedRental(r)}>
                                    <td style={{padding: '1rem'}}>{r.id.substring(0,8)}</td>
                                    <td style={{padding: '1rem'}}>{r.bookingId?.substring(0,8)}</td>
                                    <td style={{padding: '1rem'}}>{r.pickupLocation} ({r.pickupDate})</td>
                                    <td style={{padding: '1rem'}}>{r.dropoffLocation} ({r.dropoffDate})</td>
                                    <td style={{padding: '1rem'}}>{r.carType}</td>
                                    <td style={{padding: '1rem'}}>
                                        <span className={`status-badge ${r.status.toLowerCase()}`}>{r.status}</span>
                                    </td>
                                    <td style={{padding: '1rem'}}>
                                         <button className="outlined-btn" style={{padding: '6px 10px', fontSize: '0.9rem'}} onClick={(e) => { e.stopPropagation(); setSelectedRental(r); }}><FaEye /></button>
                                    </td>
                                </tr>
                            ))}
                            {rentals.length === 0 && (
                                <tr><td colSpan="7" style={{textAlign:'center', padding: '2rem'}}>No car rentals found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Car Rental Detail Modal */}
            {selectedRental && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex',
                    justifyContent: 'center', alignItems: 'center'
                }}>
                    <div className="glass-panel" style={{width: '90%', maxWidth: '600px', padding: '2rem', position: 'relative'}}>
                        <button 
                            onClick={() => setSelectedRental(null)}
                            style={{position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer'}}
                        >
                            <FaTimes />
                        </button>
                        <h3 style={{marginBottom: '1.5rem', color: 'var(--gold-primary)'}}>Car Rental Details</h3>
                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', color: '#fff'}}>
                            <div>
                                <h5 style={{color: '#aaa', marginBottom: '0.5rem', fontSize: '0.8rem', textTransform: 'uppercase'}}>Rental Info</h5>
                                <p><strong>Rental ID:</strong> {selectedRental.id}</p>
                                <p><strong>Booking Ref:</strong> {selectedRental.bookingId}</p>
                                <p><strong>Status:</strong> {selectedRental.status}</p>
                            </div>
                            <div>
                                <h5 style={{color: '#aaa', marginBottom: '0.5rem', fontSize: '0.8rem', textTransform: 'uppercase'}}>Car Details</h5>
                                <p><strong>Car Type:</strong> {selectedRental.carType}</p>
                            </div>
                            <div style={{gridColumn: 'span 2'}}>
                                <h5 style={{color: '#aaa', marginBottom: '0.5rem', fontSize: '0.8rem', textTransform: 'uppercase'}}>Pickup Details</h5>
                                <p><strong>Location:</strong> {selectedRental.pickupLocation}</p>
                                <p><strong>Date/Time:</strong> {selectedRental.pickupDate} {selectedRental.pickupTime}</p>
                            </div>
                            <div style={{gridColumn: 'span 2'}}>
                                <h5 style={{color: '#aaa', marginBottom: '0.5rem', fontSize: '0.8rem', textTransform: 'uppercase'}}>Dropoff Details</h5>
                                <p><strong>Location:</strong> {selectedRental.dropoffLocation}</p>
                                <p><strong>Date/Time:</strong> {selectedRental.dropoffDate} {selectedRental.dropoffTime}</p>
                            </div>
                        </div>
                        <div style={{marginTop: '2rem'}}>
                            <button className="outlined-btn" style={{width: '100%'}} onClick={() => setSelectedRental(null)}>Close Details</button>
                        </div>
                    </div>
                </div>
             )}
        </AdminLayout>
    );
};

export default AdminCarRentals;
