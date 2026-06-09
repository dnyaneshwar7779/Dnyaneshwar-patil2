import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import styles from '../../styles/HotelDetails.module.css';
import Footer from '../../components/Footer';

const HotelDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [hotel, setHotel] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHotel = async () => {
            try {
                const { data } = await axios.get(`/api/hotels/${id}`);
                setHotel(data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchHotel();
    }, [id]);

    const handleBookNow = (roomId) => {
        // Pass room info via state to Payment checkout
        navigate('/payment', { state: { hotelId: id, roomId, hotelName: hotel.name } });
    };

    if (loading) return <div className={styles.loadingScreen}><Navbar /> <p>Loading Hotel details...</p></div>;
    if (!hotel) return <div className={styles.loadingScreen}><Navbar /> <p>Hotel not found</p></div>;

    return (
        <>
            <Navbar />
            <div className={styles.detailsContainer}>
                {/* Hero / Cover Image */}
                <div className={styles.coverImage} style={{ backgroundImage: `url(${hotel.images[0] || 'https://images.unsplash.com/photo-1542314831-c6a4d14d8343?auto=format&fit=crop&q=80'})`}}>
                    <div className={styles.coverOverlay}>
                         <h1>{hotel.name}</h1>
                         <p className={styles.locationPin}>{hotel.location} - {hotel.address}</p>
                    </div>
                </div>

                <div className={styles.contentWrapper}>
                    <div className={`${styles.aboutSection} glass-panel`}>
                        <h2>About The Property</h2>
                        <p>{hotel.description}</p>
                    </div>

                    <h2 className={styles.sectionTitle}>Available Rooms & Suites</h2>
                    
                    <div className={styles.roomsGrid}>
                        {hotel.rooms && hotel.rooms.length > 0 ? (
                            hotel.rooms.map(room => (
                                <div key={room.id} className={`${styles.roomCard} glass-panel`}>
                                   <div className={styles.roomHeader}>
                                        <h3>{room.type}</h3>
                                        <div className={styles.priceTag}>${room.price} <span>/ night</span></div>
                                   </div>
                                   <div className={styles.roomDetails}>
                                        <p>Max Capacity: {room.capacity_adults} Adults, {room.capacity_children} Children</p>
                                        <p className={styles.availability}>Only {room.count} left available!</p>
                                   </div>
                                   <button className="gold-btn" onClick={() => handleBookNow(room.id)}>Book Now</button>
                                </div>
                            ))
                        ) : (
                            <p>No rooms available at the moment.</p>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default HotelDetails;
