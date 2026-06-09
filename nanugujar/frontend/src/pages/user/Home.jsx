import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import styles from '../../styles/Home.module.css';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const Home = () => {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useState({
      location: '',
      checkIn: '',
      checkOut: '',
      adults: 1,
      children: 0,
      rooms: 1
  });

  useEffect(() => {
    const fetchHotels = async () => {
        try {
            const { data } = await axios.get('/api/hotels');
            setHotels(data.slice(0, 3)); // Display first 3 as featured
            setLoading(false);
        } catch (err) {
            console.error('Error fetching featured hotels:', err);
            setLoading(false);
        }
    };
    fetchHotels();
  }, []);

  const handleSearch = (e) => {
      e.preventDefault();
      // Navigate to search results with query parameters
      const query = new URLSearchParams(searchParams).toString();
      navigate(`/hotels/search?${query}`);
  };

  const handleChange = (e) => {
      setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Navbar />
      <div className={styles.heroSection}>
          <div className={styles.overlay}></div>
          <div className={styles.heroContent}>
              <h1>Find Your Perfect Stay</h1>
              <p>Experience unmatched luxury and comfort at our premier destinations worldwide.</p>
              
              <div className={`${styles.searchGlass} glass-panel`}>
                  <form onSubmit={handleSearch} className={styles.searchForm}>
                      <div className={styles.inputGroup}>
                          <label>Location</label>
                          <input type="text" name="location" placeholder="Where do you want to go?" value={searchParams.location} onChange={handleChange} required />
                      </div>
                      <div className={styles.inputGroup}>
                          <label>Check In</label>
                          <input type="date" name="checkIn" value={searchParams.checkIn} onChange={handleChange} required />
                      </div>
                      <div className={styles.inputGroup}>
                          <label>Check Out</label>
                          <input type="date" name="checkOut" value={searchParams.checkOut} onChange={handleChange} required />
                      </div>
                      <div className={styles.inputGroup}>
                          <label>Guests</label>
                          <div className={styles.guestsCounter}>
                               <input type="number" name="adults" min="1" value={searchParams.adults} onChange={handleChange} title="Adults"/> Adults
                               <input type="number" name="children" min="0" value={searchParams.children} onChange={handleChange} title="Children"/> Child
                          </div>
                      </div>
                      <div className={styles.inputGroup}>
                          <button type="submit" className="gold-btn">Search Rooms</button>
                      </div>
                  </form>
              </div>
          </div>
      </div>
      
      <section className={styles.featuredSection}>
         <h2>Our Featured Destinations</h2>
         <p>Explore the most scenic locations across the globe.</p>
         
         {loading ? <p>Discovering gems...</p> : (
            <div className={styles.destinationGrid}>
                {hotels.map(hotel => (
                    <div key={hotel.id} className={styles.destCard} onClick={() => navigate(`/hotels/${hotel.id}`)}>
                        <div className={styles.imageWrapper}>
                            <img src={hotel.images[0]} alt={hotel.name} />
                        </div>
                        <span className={styles.locBadge}>{hotel.location}</span>
                        <h3>{hotel.name}</h3>
                        <p>{hotel.description?.substring(0, 120)}...</p>
                    </div>
                ))}
            </div>
         )}
      </section>
      <Footer />
    </>
  );
};

export default Home;
