import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../contexts/AuthContext';
import AdminLayout from '../../components/routing/AdminLayout';

const ManageRooms = () => {
    const { admin } = useContext(AuthContext);
    const [hotels, setHotels] = useState([]);
    const [selectedHotel, setSelectedHotel] = useState('');
    const [rooms, setRooms] = useState([]);
    
    // New Room Form
    const [formData, setFormData] = useState({
        type: 'Deluxe Room', price: '', capacity_adults: 2, capacity_children: 0, count: 5
    });

    useEffect(() => {
        // Fetch hotels to populate dropdown
        const fetchHotels = async () => {
            try {
                const { data } = await axios.get('/api/hotels');
                const managedHotels = admin.role === 'SUPERADMIN' ? data : data.filter(h => h.managerId === admin.id);
                setHotels(managedHotels);
                if(managedHotels.length > 0) {
                     setSelectedHotel(managedHotels[0].id);
                }
            } catch(err) { console.error(err); }
        };
        fetchHotels();
    }, [admin]);

    // Fetch rooms when selected hotel changes
    useEffect(() => {
        if (!selectedHotel) return;
        const fetchRooms = async () => {
            try {
                const { data } = await axios.get(`/api/hotels/${selectedHotel}`);
                setRooms(data.rooms || []);
            } catch(err) { console.error(err); }
        };
        fetchRooms();
    }, [selectedHotel]);

    const handleFormChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

    const handleAddRoom = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${admin.token}` } };
            const { data } = await axios.post('/api/rooms', { hotelId: selectedHotel, ...formData }, config);
            setRooms([...rooms, data]);
            alert('Room added to property!');
        } catch(err) { alert('Failed to add room'); }
    };

    const toggleAvailability = async (roomId, currentStatus) => {
         try {
             const config = { headers: { Authorization: `Bearer ${admin.token}` } };
             const { data } = await axios.put(`/api/rooms/${roomId}`, { isAvailable: !currentStatus }, config);
             setRooms(rooms.map(r => r.id === roomId ? data : r));
         } catch(err) { alert('Failed to update room availability'); }
    };

    return (
        <AdminLayout>
            <h2 style={{marginBottom: '2rem'}}>Manage Rooms Allocation</h2>

            <div className="glass-panel" style={{padding: '2rem', marginBottom: '2rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)'}}>Select Property to Manage</label>
                <select 
                    value={selectedHotel} 
                    onChange={e => setSelectedHotel(e.target.value)}
                    style={{width: '100%', padding: '12px', background: 'var(--bg-secondary)', color: 'white', border: '1px solid var(--border-solid)', borderRadius: '6px'}}
                >
                    {hotels.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
                </select>
            </div>

            {selectedHotel && (
                <div style={{display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem'}}>
                    {/* Add Room Column */}
                    <div className="glass-panel" style={{padding: '2rem', height: 'max-content'}}>
                        <h3 style={{marginBottom: '1rem'}}>Add Room Category</h3>
                        <form onSubmit={handleAddRoom} style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
                            <input type="text" name="type" placeholder="Category (e.g. Suite)" value={formData.type} onChange={handleFormChange} required className="admin-input" />
                            <input type="number" name="price" placeholder="Price / Night ($)" value={formData.price} onChange={handleFormChange} required className="admin-input" />
                            
                            <div style={{display: 'flex', gap: '1rem'}}>
                                 <input type="number" name="capacity_adults" placeholder="Adults" value={formData.capacity_adults} onChange={handleFormChange} required className="admin-input" style={{flex: 1}} title="Adults" />
                                 <input type="number" name="capacity_children" placeholder="Children" value={formData.capacity_children} onChange={handleFormChange} required className="admin-input" style={{flex: 1}} title="Children" />
                            </div>
                            
                            <input type="number" name="count" placeholder="Total quantity of this room type" value={formData.count} onChange={handleFormChange} required className="admin-input" />
                            <button type="submit" className="gold-btn">Save Room</button>
                        </form>
                    </div>

                    {/* Room List Column */}
                    <div>
                         <h3>Existing Categories</h3>
                         <div style={{display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem'}}>
                              {rooms.map(room => (
                                  <div key={room.id} className="glass-panel" style={{padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                      <div>
                                           <h4 style={{fontSize: '1.2rem', color: 'var(--accent-gold)'}}>{room.type}</h4>
                                           <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem'}}>${room.price} / night • Qty: {room.count}</p>
                                      </div>
                                      <div>
                                           <button 
                                                onClick={() => toggleAvailability(room.id, room.isAvailable)}
                                                className="outlined-btn" 
                                                style={{
                                                     borderColor: room.isAvailable ? '#34c759' : '#ff3b30', 
                                                     color: room.isAvailable ? '#34c759' : '#ff3b30'
                                                }}>
                                                {room.isAvailable ? 'Available' : 'Unavailable'}
                                           </button>
                                      </div>
                                  </div>
                              ))}
                              {rooms.length === 0 && <p style={{color: 'var(--text-secondary)'}}>No rooms added yet.</p>}
                         </div>
                    </div>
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

export default ManageRooms;
