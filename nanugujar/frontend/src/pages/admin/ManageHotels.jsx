import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../contexts/AuthContext';
import AdminLayout from '../../components/routing/AdminLayout';

const ManageHotels = () => {
    const { admin } = useContext(AuthContext);
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Simple Add Form State
    const [formData, setFormData] = useState({
        name: '', location: '', address: '', description: '', images: ''
    });

    useEffect(() => {
        const fetchHotels = async () => {
            try {
                // To keep it simple, we fetch all hotels, but SuperAdmins see all, Managers see only theirs
                const { data } = await axios.get('/api/hotels');
                
                if (admin.role === 'SUPERADMIN') {
                     setHotels(data);
                } else {
                     setHotels(data.filter(h => h.managerId === admin.id));
                }
                setLoading(false);
            } catch(err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchHotels();
    }, [admin]);

    const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

    const handleAddHotel = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${admin.token}` } };
            // Split images string by comma into array for JSON column
            const imageArray = formData.images.split(',').map(img => img.trim());
            
            const { data } = await axios.post('/api/hotels', { ...formData, images: imageArray }, config);
            setHotels([...hotels, data]);
            setFormData({ name: '', location: '', address: '', description: '', images: '' });
            alert('Hotel added successfully');
        } catch(err) {
             alert(err.response?.data?.message || 'Failed to add hotel');
        }
    };

    return (
        <AdminLayout>
            <h2 style={{marginBottom: '2rem'}}>Manage Properties (Hotels)</h2>

            {/* Add New Hotel Form - Visible easily for SuperAdmin */}
            <div className="glass-panel" style={{padding: '2rem', marginBottom: '3rem'}}>
                 <h3 style={{marginBottom: '1rem'}}>Add New Hotel</h3>
                 <form onSubmit={handleAddHotel} style={{display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '600px'}}>
                     <input type="text" name="name" placeholder="Hotel Name" value={formData.name} onChange={handleChange} required className="admin-input" />
                     <input type="text" name="location" placeholder="City / Location (e.g. Agra)" value={formData.location} onChange={handleChange} required className="admin-input" />
                     <input type="text" name="address" placeholder="Full Address" value={formData.address} onChange={handleChange} required className="admin-input" />
                     <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required className="admin-input" rows="3"></textarea>
                     <input type="text" name="images" placeholder="Image URLs (comma separated)" value={formData.images} onChange={handleChange} className="admin-input" />
                     <button type="submit" className="gold-btn" style={{width: 'max-content'}}>Create Property</button>
                 </form>
            </div>

            <h3>Your Managed Properties</h3>
            {loading ? <p>Loading properties...</p> : (
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem'}}>
                     {hotels.map(hotel => (
                         <div key={hotel.id} className="glass-panel" style={{padding: '1.5rem'}}>
                             <img src={hotel.images[0] || 'https://via.placeholder.com/300x150'} alt={hotel.name} style={{width:'100%', height:'150px', objectFit:'cover', borderRadius:'8px', marginBottom:'1rem'}} />
                             <h4 style={{fontSize: '1.2rem', color: 'var(--accent-gold)'}}>{hotel.name}</h4>
                             <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem'}}>{hotel.location}</p>
                             <button className="outlined-btn" style={{width: '100%'}}>Edit Details (Coming Soon)</button>
                         </div>
                     ))}
                </div>
            )}

            <style jsx="true">{`
                .admin-input {
                    padding: 12px;
                    background: rgba(255,255,255,0.05);
                    border: 1px solid var(--border-solid);
                    border-radius: 6px;
                    color: white;
                }
            `}</style>
        </AdminLayout>
    );
};

export default ManageHotels;
