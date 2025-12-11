// frontend/src/components/CitizenForm.jsx
import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';

function CitizenForm() {
    // Check for auth
    const token = localStorage.getItem('token');
    const isCitizen = localStorage.getItem('role') === 'citizen';
    const isAuthenticated = token && isCitizen;

    // Initial state for form data
    const [formData, setFormData] = useState({ citizenName: '', description: '' });
    // State for the uploaded photo file
    const [selectedFile, setSelectedFile] = useState(null);
    // State for loading/submission status
    const [loading, setLoading] = useState(false);
    // State for success message
    const [message, setMessage] = useState('');
    // State for error message
    const [error, setError] = useState(null);

    // If authenticated, we might want to auto-fill name or just send "Me"
    useEffect(() => {
        if (isAuthenticated) {
            setFormData(prev => ({ ...prev, citizenName: 'Registered Citizen' }));
        }
    }, [isAuthenticated]);

    // Handles text input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setMessage('');
        setError(null);
    };

    // Handles file selection
    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    // Handles form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError(null);

        try {
            const data = new FormData();
            // If authenticated, the backend will link the ID. Name is secondary.
            data.append('citizenName', formData.citizenName || 'Anonymous');
            data.append('description', formData.description);
            if (selectedFile) {
                data.append('photo', selectedFile);
            }

            const headers = {};
            if (isAuthenticated) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const response = await fetch(`${API_BASE_URL}/api/complaints/upload`, {
                method: 'POST',
                headers: headers, // Add auth header
                body: data,
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Submission failed.');
            }

            // Success! 
            setMessage(
                `Success! Your complaint ID is: ${result._id}. Department: ${result.departmentTag}`
            );

            // Clear the form
            setFormData({ citizenName: isAuthenticated ? 'Registered Citizen' : '', description: '' });
            setSelectedFile(null);

        } catch (err) {
            setError(err.message || 'An unknown error occurred during submission.');
            console.error('Submission Error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-page-container">
            <h2 className="form-title">
                {isAuthenticated ? 'File New Complaint' : 'Citizen Complaint Submission'}
            </h2>
            <form onSubmit={handleSubmit} className="complaint-form">

                {/* 1. Name/Tracking ID Field - Only show if NOT authenticated */}
                {!isAuthenticated && (
                    <div className="form-group">
                        <label htmlFor="citizenName" className="form-label">Your Name / Tracking ID:</label>
                        <input
                            type="text"
                            id="citizenName"
                            name="citizenName"
                            value={formData.citizenName}
                            onChange={handleChange}
                            className="form-input"
                            required
                        />
                    </div>
                )}

                {/* 2. Description Field */}
                <div className="form-group">
                    <label htmlFor="description" className="form-label">Complaint Description:</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="form-textarea"
                        rows="5"
                        required
                    />
                </div>

                {/* 3. Photo Upload */}
                <div className="form-group">
                    <label htmlFor="photo" className="form-label">Add Photo (Optional):</label>
                    <input
                        type="file"
                        id="photo"
                        name="photo"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="form-file-input"
                    />
                </div>

                {/* 4. Submission & Status */}
                <button type="submit" disabled={loading} className="form-submit-btn">
                    {loading ? 'Submitting...' : 'Submit Complaint'}
                </button>

                {/* Display Messages */}
                {message && <p className="form-message success-message">{message}</p>}
                {error && <p className="form-message error-message">Error: {error}</p>}

            </form>
        </div>
    );
}

export default CitizenForm;