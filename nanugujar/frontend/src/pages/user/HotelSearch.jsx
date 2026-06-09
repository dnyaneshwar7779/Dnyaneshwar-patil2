import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import styles from '../../styles/HotelList.module.css';
import Footer from '../../components/Footer';
import { FaMapMarkerAlt } from 'react-icons/fa';

const HotelSearch = () => {
    const [searchParams] = useSearchParams();
    const location = searchParams.get('location');
    const [hotels, setHotels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHotels = async () => {
            try {
                // If location exists, add it to query
                const query = location ? `?location=${location}` : '';
                const { data } = await axios.get(`/api/hotels${query}`);
                setHotels(data);
                setLoading(false);
            } catch (err) {
                setError(err.response?.data?.message || 'Error fetching hotels');
                setLoading(false);
            }
        };
        fetchHotels();
    }, [location]);

    return (
        <>
            <Navbar />
            <div className={styles.searchPageContainer}>
                <div className={styles.pageHeader}>
                    <h2>{location ? `Stays in ${location}` : 'Explore All Destinations'}</h2>
                    <p>{hotels.length} luxurious properties found</p>
                </div>

                {loading ? <div className={styles.loader}>Loading pristine locations...</div> : error ? <div className={styles.error}>{error}</div> : (
                    <div className={styles.hotelGrid}>
                        {hotels.map(hotel => (
                            <div key={hotel.id} className={`${styles.hotelCard} glass-panel`}>
                                <div className={styles.imageBox}>
                                    <img src={hotel.images[0] || 'https://images.unsplash.com/photo-1542314831-c6a4d14d8343?auto=format&fit=crop&q=80&w=600'} alt={hotel.name} />
                                </div>
                                <div className={styles.cardInfo}>
                                    <h3>{hotel.name}</h3>
                                    <p className={styles.location}><FaMapMarkerAlt /> {hotel.location}</p>
                                    <p className={styles.desc}>{hotel.description?.substring(0, 100)}...</p>
                                    <Link to={`/hotels/${hotel.id}`} className={`gold-btn ${styles.viewBtn}`}>View Rooms</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <Footer />
        </>
    );
};

export default HotelSearch;
