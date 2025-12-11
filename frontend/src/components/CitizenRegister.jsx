// frontend/src/components/CitizenRegister.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { API_BASE_URL } from '../config';
import './Login.css'; // Reusing styles

function CitizenRegister() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const { username, email, password } = formData;

    const onChange = e =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setMessage('Creating Account...');
        setMessageType('info');

        try {
            const response = await fetch(`${API_BASE_URL}/api/auth/register-citizen`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('role', 'citizen');

                setMessage('Registration Successful! Redirecting...');
                setMessageType('success');

                setTimeout(() => {
                    navigate('/citizen/file');
                }, 1000);
            } else {
                setMessage(data.message || 'Registration failed.');
                setMessageType('error');
            }
        } catch (error) {
            setMessage('Network error. Could not reach server.');
            setMessageType('error');
        }
    };

    return (
        <div className="login-page-container">
            <div className="login-card">
                <div className="login-header">
                    <h2>Create Account</h2>
                    <p>Join the Municipality Portal</p>
                </div>

                <form onSubmit={onSubmit}>
                    <div className="form-group">
                        <label className="input-label" htmlFor="username">Username</label>
                        <div className="input-wrapper">
                            <input
                                id="username"
                                className="form-input"
                                type="text"
                                name="username"
                                value={username}
                                onChange={onChange}
                                placeholder="Choose a username"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="input-label" htmlFor="email">Email Address</label>
                        <div className="input-wrapper">
                            <input
                                id="email"
                                className="form-input"
                                type="email"
                                name="email"
                                value={email}
                                onChange={onChange}
                                placeholder="Enter your email"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="input-label" htmlFor="password">Password</label>
                        <div className="input-wrapper">
                            <input
                                id="password"
                                className="form-input"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={password}
                                onChange={onChange}
                                placeholder="Choose a password"
                                required
                            />
                            <button
                                type="button"
                                className="password-toggle-btn"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                )}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="submit-btn" disabled={messageType === 'info'}>
                        {messageType === 'info' ? 'Creating Account...' : 'Register'}
                    </button>
                </form>

                <div style={{ marginTop: '1.5rem', fontSize: '0.9rem' }}>
                    <p>Already have an account? <Link to="/citizen/login" style={{ color: '#667eea', fontWeight: 'bold' }}>Login here</Link></p>
                    <div style={{ marginTop: '10px' }}>
                        <Link to="/" style={{ color: '#718096', textDecoration: 'none' }}>← Back to Home</Link>
                    </div>
                </div>

                {message && (
                    <div className={`status-message message-${messageType}`}>
                        {message}
                    </div>
                )}
            </div>
        </div>
    );
}

export default CitizenRegister;
