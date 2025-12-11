// frontend/src/components/CitizenHistory.jsx
import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';
import './CitizenHistory.css'; // We'll create simple styles or reuse App.css

function CitizenHistory() {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch(`${API_BASE_URL}/api/complaints/my-complaints`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    throw new Error('Failed to fetch history');
                }

                const data = await response.json();
                setComplaints(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    if (loading) return <div className="loading-spinner">Loading history...</div>;
    if (error) return <div className="error-message">Error: {error}</div>;

    return (
        <div className="history-container">
            <h2>My Complaint History</h2>
            {complaints.length === 0 ? (
                <p>You haven't filed any complaints yet.</p>
            ) : (
                <div className="complaint-list">
                    {complaints.map(complaint => (
                        <div key={complaint._id} className="complaint-card-citizen">
                            <div className="complaint-header">
                                <span className={`status-badge status-${complaint.status.toLowerCase().replace(' ', '-')}`}>
                                    {complaint.status}
                                </span>
                                <span className="complaint-date">
                                    {new Date(complaint.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                            <p className="complaint-id">ID: {complaint._id}</p>
                            <div className="history-details">
                                <p><strong>Department:</strong> {complaint.departmentTag}</p>
                                <p><strong>Description:</strong> {complaint.description}</p>
                                {complaint.resolutionNote && (
                                    <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#fff5f5', borderRadius: '4px', border: '1px solid #fed7d7' }}>
                                        <p style={{ color: '#c53030', fontWeight: 'bold', margin: 0 }}>Feedback/Reason:</p>
                                        <p style={{ margin: '5px 0 0 0', color: '#2d3748' }}>{complaint.resolutionNote}</p>
                                    </div>
                                )}
                            </div>
                            {complaint.photoUrl && (
                                <div className="complaint-thumbnail">
                                    <img src={`${API_BASE_URL}/${complaint.photoUrl.replace(/\\/g, '/')}`} alt="Evidence" width="100" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default CitizenHistory;
