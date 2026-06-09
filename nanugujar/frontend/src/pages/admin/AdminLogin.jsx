import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../contexts/AuthContext';
import styles from '../../styles/Auth.module.css'; // Reusing Auth layout for simplicity

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { loginAdmin } = useContext(AuthContext);
    const navigate = useNavigate();

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { 'Content-Type': 'application/json' } };
            const { data } = await axios.post('/api/admins/login', { email, password }, config);
            loginAdmin(data);
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Admin login failed');
        }
    };

    return (
        <div className={styles.authContainer}>
            <div className={`${styles.authBox} glass-panel`}>
                <h2 style={{color: 'var(--accent-blue)'}}>Admin Portal</h2>
                <p>Authorized Personnel Only</p>
                {error && <div className={styles.errorMsg}>{error}</div>}
                
                <form onSubmit={submitHandler}>
                    <div className={styles.formGroup}>
                        <label>Email Address</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className={styles.formGroup} style={{position: 'relative'}}>
                        <label>Password</label>
                        <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required />
                        <button type="button" onClick={() => setShowPassword(s => !s)} style={{position: 'absolute', right: '0.5rem', top: '2.25rem', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--accent-blue)'}}>
                            {showPassword ? 'Hide' : 'Show'}
                        </button>
                    </div>
                    <button type="submit" className="outlined-btn" style={{width: '100%', marginTop: '1rem', borderColor: 'var(--accent-blue)', color: 'var(--accent-blue)'}}>
                         Access Portal
                    </button>
                </form>

                <div className={styles.redirectLink}>
                    <Link to="/">Back to Main Site</Link>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
