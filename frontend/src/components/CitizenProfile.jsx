// frontend/src/components/CitizenProfile.jsx
import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function CitizenProfile() {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    // Edit Mode State
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({
        username: '',
        gender: '',
        phone: '',
        address: ''
    });

    // Password Change State
    const [showPasswordChange, setShowPasswordChange] = useState(false);
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: ''
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_BASE_URL}/api/auth/profile`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setProfile(data);
                setEditData({
                    username: data.username || '',
                    gender: data.gender || '',
                    phone: data.phone || '',
                    address: data.address || ''
                });
            }
        } catch (err) {
            console.error("Profile fetch error", err);
        } finally {
            setLoading(false);
        }
    };

    const handleEditChange = (e) => {
        setEditData({ ...editData, [e.target.name]: e.target.value });
    };

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setMessage('Saving...');
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_BASE_URL}/api/auth/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(editData)
            });

            if (res.ok) {
                const updated = await res.json();
                setProfile(updated);
                setIsEditing(false); // Exit edit mode
                setMessage('Profile updated successfully!');
                setTimeout(() => setMessage(''), 3000);
            } else {
                setMessage('Failed to save.');
            }
        } catch (err) {
            setMessage('Network error.');
        }
    };

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    const handleSubmitPassword = async (e) => {
        e.preventDefault();
        setMessage('Updating password...');
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_BASE_URL}/api/auth/change-password`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(passwordData)
            });

            const data = await res.json();
            if (res.ok) {
                setMessage('Password updated successfully!');
                setShowPasswordChange(false);
                setPasswordData({ currentPassword: '', newPassword: '' });
            } else {
                setMessage(data.message || 'Failed to update password');
            }
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage('Network error.');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/');
    };

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}><p>Loading Profile...</p></div>;

    return (
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '2rem' }}>
            <div className="login-card" style={{ maxWidth: '600px', textAlign: 'left' }}>
                <div className="login-header" style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👤</div>
                    <h2>My Profile</h2>
                    <p>Manage your account settings</p>
                </div>

                {message && <div style={{
                    padding: '10px',
                    borderRadius: '5px',
                    marginBottom: '15px',
                    textAlign: 'center',
                    background: message.includes('Success') || message.includes('successfully') ? '#f0fff4' : '#fff5f5',
                    color: message.includes('Success') || message.includes('successfully') ? '#2f855a' : '#c53030'
                }}>
                    {message}
                </div>}

                {!isEditing && !showPasswordChange ? (
                    // VIEW MODE
                    <div>
                        <div className="form-group">
                            <label className="label">Name</label>
                            <div className="form-input" style={{ background: '#f7fafc' }}>{profile.username}</div>
                        </div>
                        <div className="form-group">
                            <label className="label">Email</label>
                            <div className="form-input" style={{ background: '#f7fafc' }}>{profile.email}</div>
                        </div>
                        <div className="form-group">
                            <label className="label">Gender</label>
                            <div className="form-input" style={{ background: '#f7fafc' }}>{profile.gender || 'Not specified'}</div>
                        </div>
                        <div className="form-group">
                            <label className="label">Phone</label>
                            <div className="form-input" style={{ background: '#f7fafc' }}>{profile.phone || 'Not specified'}</div>
                        </div>
                        <div className="form-group">
                            <label className="label">Home Address</label>
                            <div className="form-input" style={{ background: '#f7fafc', minHeight: '50px' }}>
                                {profile.address || 'No address saved.'}
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginTop: '2rem' }}>
                            <button onClick={() => setIsEditing(true)} className="submit-btn" style={{ marginTop: 0 }}>
                                Edit Profile
                            </button>
                            <button onClick={() => setShowPasswordChange(true)} className="submit-btn" style={{ marginTop: 0, background: '#4a5568' }}>
                                Change Password
                            </button>
                        </div>
                    </div>
                ) : showPasswordChange ? (
                    // PASSWORD MODE
                    <form onSubmit={handleSubmitPassword}>
                        <h3 style={{ marginBottom: '1rem' }}>Change Password</h3>
                        <div className="form-group">
                            <label className="label">Current Password</label>
                            <input
                                type="password"
                                name="currentPassword"
                                className="form-input"
                                value={passwordData.currentPassword}
                                onChange={handlePasswordChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="label">New Password</label>
                            <input
                                type="password"
                                name="newPassword"
                                className="form-input"
                                value={passwordData.newPassword}
                                onChange={handlePasswordChange}
                                required
                                minLength="6"
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '10px', marginTop: '2rem' }}>
                            <button type="button" onClick={() => setShowPasswordChange(false)} className="submit-btn" style={{ marginTop: 0, background: '#718096' }}>
                                Cancel
                            </button>
                            <button type="submit" className="submit-btn" style={{ marginTop: 0 }}>
                                Update Password
                            </button>
                        </div>
                    </form>
                ) : (
                    // EDIT MODE
                    <form onSubmit={handleSaveProfile}>
                        <h3 style={{ marginBottom: '1rem' }}>Edit Profile</h3>
                        <div className="form-group">
                            <label className="label">Name</label>
                            <input
                                name="username"
                                className="form-input"
                                value={editData.username}
                                onChange={handleEditChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label className="label">Gender</label>
                            <select
                                name="gender"
                                className="form-input"
                                value={editData.gender}
                                onChange={handleEditChange}
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="label">Phone</label>
                            <input
                                name="phone"
                                className="form-input"
                                value={editData.phone}
                                onChange={handleEditChange}
                                placeholder="e.g. +91 9876543210"
                            />
                        </div>
                        <div className="form-group">
                            <label className="label">Home Address</label>
                            <textarea
                                name="address"
                                className="form-input"
                                value={editData.address}
                                onChange={handleEditChange}
                                rows="3"
                                style={{ resize: 'vertical' }}
                                placeholder="Enter your full address"
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '10px', marginTop: '2rem' }}>
                            <button type="button" onClick={() => setIsEditing(false)} className="submit-btn" style={{ marginTop: 0, background: '#718096' }}>
                                Cancel
                            </button>
                            <button type="submit" className="submit-btn" style={{ marginTop: 0 }}>
                                Save Changes
                            </button>
                        </div>
                    </form>
                )}

                {!isEditing && !showPasswordChange && (
                    <button onClick={handleLogout} className="submit-btn" style={{ background: '#e53e3e', marginTop: '1.5rem' }}>
                        Logout
                    </button>
                )}
            </div>
        </div>
    );
}

export default CitizenProfile;
