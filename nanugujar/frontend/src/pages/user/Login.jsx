import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import axios from 'axios';
import styles from '../../styles/Auth.module.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { loginUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { 'Content-Type': 'application/json' } };
            const { data } = await axios.post('/api/users/login', { email, password }, config);
            loginUser(data);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className={styles.authContainer}>
            <div className={`${styles.authBox} glass-panel`}>
                <h2>Welcome Back</h2>
                <p>Sign in to continue your journey</p>
                {error && <div className={styles.errorMsg}>{error}</div>}
                <form onSubmit={submitHandler}>
                    <div className={styles.formGroup}>
                        <label>Email Address</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className={styles.formGroup}>
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" className={`gold-btn ${styles.submitBtn}`}>Sign In</button>
                </form>
                <div className={styles.redirectLink}>
                    Don't have an account? <Link to="/register">Register here</Link>
                </div>
                <div className={styles.redirectLink} style={{ marginTop: '1rem', fontSize: '0.85rem' }}>
                    Are you an administrator? <Link to="/admin/login" style={{ color: 'var(--accent-blue)' }}>Access Admin Portal</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
