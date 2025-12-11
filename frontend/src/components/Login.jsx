// frontend/src/components/Login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';
import { API_BASE_URL } from '../config'; // Import the new styles

function Login({ setIsAuthenticated }) {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'info', 'error', 'success'
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const { username, password } = formData;

  const onChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setMessage('Logging in...');
    setMessageType('info');

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        // Save the JWT token to local storage
        localStorage.setItem('token', data.token);

        // Update app state and redirect the user
        setIsAuthenticated(true);
        setMessage('Login Successful! Redirecting...');
        setMessageType('success');

        setTimeout(() => {
          navigate('/municipality/dashboard');
        }, 1000); // Small delay to show success message
      } else {
        setMessage(data.message || 'Login failed. Check credentials.');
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
          <h2>Welcome Back</h2>
          <p>Please log in to the Municipality Portal</p>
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
                placeholder="Enter your username"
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
                placeholder="Enter your password"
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
            {messageType === 'info' ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {message && (
          <div className={`status-message message-${messageType}`}>
            {message}
          </div>
        )}

        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <Link to="/" style={{ color: '#718096', textDecoration: 'none', fontSize: '0.9rem' }}>← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;