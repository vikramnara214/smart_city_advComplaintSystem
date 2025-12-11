// frontend/src/components/MunicipalityRejected.jsx
import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import { API_BASE_URL } from '../config';
import ComplaintCard from './ComplaintCard';

function MunicipalityRejected() {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const token = localStorage.getItem('token');
                // We reuse the pending route? No, we need a route for rejected.
                // Actually, we can assume we might need a general fetch, or just client-side filter if the API was generic.
                // BUT, looking at `complaints.js` (backend), we have `pending` and `completed`. We DON'T have a `rejected` route yet.
                // Wait, I can't client-side filter if I can't fetch them.
                // I should update backend to have /rejected OR update /pending to be /all?
                // Let's create a NEW route /rejected in backend first? Or just use a client-side filter on "All"?
                // The pattern so far is specific routes. 
                // I will implement a quick backend route for /rejected.
                // FOR NOW: I'll assume I'll add the route in a sec.

                const response = await fetch(`${API_BASE_URL} /api/complaints / rejected`, { // NEW ROUTE
                    headers: { 'Authorization': `Bearer ${token} ` }
                });
                const data = await response.json();
                setComplaints(data);
            } catch (err) {
                console.error("Error", err);
            } finally {
                setLoading(false);
            }
        };
        fetchComplaints();
    }, []);

    const handleStatusChange = (updated) => {
        // If status changes from rejected (e.g. back to pending?), remove it.
        // But currently admins can't un-reject. So this is just strict list.
    };

    return (
        <div className="content-container">
            <h2>Rejected Complaints</h2>
            <div className="complaint-list">
                {loading ? <p>Loading...</p> : complaints.length === 0 ? <p>No rejected complaints.</p> : (
                    complaints.map(c => <ComplaintCard key={c._id} complaint={c} onStatusUpdate={handleStatusChange} />)
                )}
            </div>
        </div>
    );
}

export default MunicipalityRejected;
