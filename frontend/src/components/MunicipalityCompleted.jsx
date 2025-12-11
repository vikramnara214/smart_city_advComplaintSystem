// frontend/src/components/MunicipalityCompleted.jsx
import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import { API_BASE_URL } from '../config';
import ComplaintCard from './ComplaintCard';

function MunicipalityCompleted() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompletedComplaints = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/api/complaints/completed`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const data = await response.json();
        // Ensure data is array
        if (Array.isArray(data)) {
          setComplaints(data);
        } else {
          console.error("API did not return an array:", data);
          setComplaints([]);
        }
      } catch (error) {
        console.error('Error fetching completed complaints:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCompletedComplaints();
  }, []);

  const handleStatusChange = () => {
    // If a completed item changes status (unlikely in this view, but good for completeness)
  }

  if (loading) return <div className="content-container">Loading Completed Complaints...</div>;

  return (
    <div className="content-container">
      <h2>Completed Complaints ({complaints.length})</h2>

      {complaints.length === 0 ? (
        <p>No complaints have been marked completed yet.</p>
      ) : (
        <div className="complaint-list">
          {complaints.map((c) => (
            <ComplaintCard key={c._id} complaint={c} onStatusUpdate={handleStatusChange} />
          ))}
        </div>
      )}
    </div>
  );
}
export default MunicipalityCompleted;