import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../contexts/AuthContext';
import AdminLayout from '../../components/routing/AdminLayout';
import { FaTrash, FaEye, FaPlus, FaTimes } from 'react-icons/fa';

const AdminAttractions = () => {
    const { admin } = useContext(AuthContext);
    const [attractions, setAttractions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [selectedAttraction, setSelectedAttraction] = useState(null);
    const [newAttraction, setNewAttraction] = useState({
        name: '',
        location: '',
        description: '',
        imageUrl: '' // Simplified for one image
    });

    const fetchAttractions = async () => {
        try {
            const { data } = await axios.get('/api/attractions');
            setAttractions(data);
            setLoading(false);
        } catch(err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAttractions();
    }, []);

    const handleInputChange = (e) => {
        setNewAttraction({ ...newAttraction, [e.target.name]: e.target.value });
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${admin.token}` } };
            const payload = {
                ...newAttraction,
                images: [newAttraction.imageUrl]
            };
            await axios.post('/api/attractions', payload, config);
            alert('Attraction added successfully!');
            setNewAttraction({ name: '', location: '', description: '', imageUrl: '' });
            setShowAddForm(false);
            fetchAttractions();
        } catch(err) {
            alert(err.response?.data?.message || 'Error adding attraction');
        }
    };

    const handleDelete = async (id) => {
        if(window.confirm('Are you sure you want to delete this attraction?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${admin.token}` } };
                await axios.delete(`/api/attractions/${id}`, config);
                fetchAttractions();
            } catch(err) {
                alert(err.response?.data?.message || 'Error deleting attraction');
            }
        }
    };

    return (
        <AdminLayout>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
                <h2>Manage Attractions</h2>
                <button className="gold-btn" onClick={() => setShowAddForm(true)}>
                    <FaPlus /> Add New Attraction
                </button>
            </div>

            {/* Add Form Overlay */}
            {showAddForm && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex',
                    justifyContent: 'center', alignItems: 'center'
                }}>
                    <div className="glass-panel" style={{width: '90%', maxWidth: '500px', padding: '2rem', position: 'relative'}}>
                        <button 
                            onClick={() => setShowAddForm(false)}
                            style={{position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer'}}
                        >
                            <FaTimes />
                        </button>
                        <h3 style={{marginBottom: '1.5rem'}}>Add New Landmark</h3>
                        <form onSubmit={handleCreate}>
                            <div style={{marginBottom: '1rem'}}>
                                <label style={{display: 'block', marginBottom: '0.5rem'}}>Name</label>
                                <input 
                                    type="text" name="name" style={{width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border-solid)', background: 'rgba(255,255,255,0.05)', color: '#fff'}}
                                    value={newAttraction.name} onChange={handleInputChange} required 
                                />
                            </div>
                            <div style={{marginBottom: '1rem'}}>
                                <label style={{display: 'block', marginBottom: '0.5rem'}}>Location</label>
                                <input 
                                    type="text" name="location" style={{width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border-solid)', background: 'rgba(255,255,255,0.05)', color: '#fff'}}
                                    value={newAttraction.location} onChange={handleInputChange} required 
                                />
                            </div>
                            <div style={{marginBottom: '1rem'}}>
                                <label style={{display: 'block', marginBottom: '0.5rem'}}>Image URL</label>
                                <input 
                                    type="text" name="imageUrl" style={{width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border-solid)', background: 'rgba(255,255,255,0.05)', color: '#fff'}}
                                    value={newAttraction.imageUrl} onChange={handleInputChange} placeholder="https://..."
                                />
                            </div>
                            <div style={{marginBottom: '1.5rem'}}>
                                <label style={{display: 'block', marginBottom: '0.5rem'}}>Description</label>
                                <textarea 
                                    name="description" rows="4" style={{width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--border-solid)', background: 'rgba(255,255,255,0.05)', color: '#fff'}}
                                    value={newAttraction.description} onChange={handleInputChange} required
                                ></textarea>
                            </div>
                            <button type="submit" className="gold-btn" style={{width: '100%'}}>Save Attraction</button>
                        </form>
                    </div>
                </div>
            )}

            {/* Detail Modal */}
            {selectedAttraction && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex',
                    justifyContent: 'center', alignItems: 'center'
                }}>
                    <div className="glass-panel" style={{width: '90%', maxWidth: '650px', padding: '2rem', position: 'relative', maxHeight: '90vh', overflowY: 'auto'}}>
                        <button 
                            onClick={() => setSelectedAttraction(null)}
                            style={{position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer'}}
                        >
                            <FaTimes />
                        </button>
                        <div style={{marginBottom: '1.5rem'}}>
                            <img 
                                src={selectedAttraction.images[0] || 'https://via.placeholder.com/600x300'} 
                                alt={selectedAttraction.name} 
                                style={{width: '100%', height: '300px', objectFit: 'cover', borderRadius: '12px'}}
                            />
                        </div>
                        <h2 style={{color: 'var(--gold-primary)', marginBottom: '0.5rem'}}>{selectedAttraction.name}</h2>
                        <h4 style={{marginBottom: '1rem', color: '#aaa'}}>{selectedAttraction.location}</h4>
                        <p style={{lineHeight: '1.6', fontSize: '1.1rem', marginBottom: '1.5rem'}}>{selectedAttraction.description}</p>
                        <div style={{display: 'flex', gap: '1rem'}}>
                             <button className="outlined-btn" onClick={() => setSelectedAttraction(null)}>Close</button>
                             <button 
                                className="outlined-btn" 
                                style={{color: '#ff3b30', borderColor: '#ff3b30'}}
                                onClick={() => { handleDelete(selectedAttraction.id); setSelectedAttraction(null); }}
                            >
                                <FaTrash /> Delete
                             </button>
                        </div>
                    </div>
                </div>
            )}
            
            {loading ? <p>Loading landmarks...</p> : (
                <div className="glass-panel" style={{padding: '2rem', overflowX: 'auto'}}>
                    <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
                        <thead>
                            <tr style={{borderBottom: '1px solid var(--border-solid)'}}>
                                <th style={{padding: '1rem'}}>Name</th>
                                <th style={{padding: '1rem'}}>Location</th>
                                <th style={{padding: '1rem'}}>Description</th>
                                <th style={{padding: '1rem', textAlign: 'right'}}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attractions.map(a => (
                                <tr key={a.id} style={{borderBottom: '1px solid var(--border-solid)', cursor: 'pointer'}} className="table-row-hover">
                                    <td style={{padding: '1rem'}} onClick={() => setSelectedAttraction(a)}>{a.name}</td>
                                    <td style={{padding: '1rem'}} onClick={() => setSelectedAttraction(a)}>{a.location}</td>
                                    <td style={{padding: '1rem'}} onClick={() => setSelectedAttraction(a)}>{a.description?.substring(0, 80)}...</td>
                                    <td style={{padding: '1rem', textAlign: 'right'}}>
                                        <button 
                                            className="outlined-btn" 
                                            style={{padding: '6px', fontSize: '1rem', marginRight: '0.5rem'}}
                                            onClick={(e) => { e.stopPropagation(); setSelectedAttraction(a); }}
                                            title="View Details"
                                        >
                                            <FaEye />
                                        </button>
                                        <button 
                                            className="outlined-btn" 
                                            style={{padding: '6px', fontSize: '1rem', color: '#ff3b30', borderColor: '#ff3b30'}}
                                            onClick={(e) => { e.stopPropagation(); handleDelete(a.id); }}
                                            title="Delete"
                                        >
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {attractions.length === 0 && (
                                <tr><td colSpan="4" style={{textAlign:'center', padding: '2rem'}}>No attractions found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </AdminLayout>
    );
};

export default AdminAttractions;
