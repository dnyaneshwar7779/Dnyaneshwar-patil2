import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import styles from '../../styles/Attractions.module.css';
import Footer from '../../components/Footer';

const Attractions = () => {
    const navigate = useNavigate();
    const [attractions, setAttractions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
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
        fetchAttractions();
    }, []);

    const exploreNearestHotels = (location) => {
         // Seamlessly redirects to hotel searches with the location pre-filled
         navigate(`/hotels/search?location=${encodeURIComponent(location)}`);
    };

    return (
        <>
            <Navbar />
            <div className={styles.container}>
                 <div className={styles.header}>
                      <h1>Wonders of the World</h1>
                      <p>Discover magnificent landmarks and find the most luxurious stays nearby.</p>
                 </div>

                 {loading ? <p className={styles.loading}>Loading breathtaking destinations...</p> : (
                      <div className={styles.grid}>
                          {attractions.map(attraction => (
                               <div key={attraction.id} className={`${styles.card} glass-panel`}>
                                   <div className={styles.imageWrap}>
                                        <img src={attraction.images[0] || 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&q=80'} alt={attraction.name} />
                                   </div>
                                   <div className={styles.cardBody}>
                                        <span className={styles.locationTag}>{attraction.location}</span>
                                        <h3>{attraction.name}</h3>
                                        <p>{attraction.description}</p>
                                        
                                        <div className={styles.actionArea}>
                                            <p>Experience the majesty in person.</p>
                                            <button className="gold-btn" onClick={() => exploreNearestHotels(attraction.location)}>
                                                Find Hotels Near {attraction.name}
                                            </button>
                                        </div>
                                   </div>
                               </div>
                          ))}
                          
                          {attractions.length === 0 && (
                              <div className={styles.empty}>
                                  <p>No attractions have been added yet.</p>
                              </div>
                          )}
                      </div>
                 )}
            </div>
            <Footer />
        </>
    );
};

export default Attractions;
