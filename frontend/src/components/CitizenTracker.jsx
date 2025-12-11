// frontend/src/components/CitizenTracker.jsx
import React, { useState } from 'react';
import { API_BASE_URL } from '../config';

function CitizenTracker() {
  const [complaintId, setComplaintId] = useState('');
  const [complaint, setComplaint] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!complaintId) return;

    setMessage('');
    setComplaint(null);
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/complaints/${complaintId}`);

      if (response.ok) {
        const data = await response.json();
        setComplaint(data);
        setMessage('Complaint found!');
      } else if (response.status === 404) {
        setMessage('Complaint ID not found. Please check the ID.');
      } else {
        setMessage('An error occurred while fetching the complaint.');
      }
    } catch (error) {
      setMessage('Network error or server connection failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="content-container">
      <h2>Track Complaint Status</h2>
      <form onSubmit={handleTrack} className="track-form">
        <input
          type="text"
          value={complaintId}
          onChange={(e) => setComplaintId(e.target.value)}
          placeholder="Enter Complaint ID (e.g., 60c72b9f...)"
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Track Status'}
        </button>
      </form>

      {message && <p className="status-message">{message}</p>}

      {complaint && (
        <div className={`complaint-card ${complaint.status.toLowerCase().replace(' ', '-')}`}>
          <h3>Status: **{complaint.status}**</h3>
          <p><strong>Department:</strong> {complaint.departmentTag}</p>
          <p><strong>Description:</strong> {complaint.description}</p>
          <p><strong>Filed On:</strong> {new Date(complaint.createdAt).toLocaleDateString()}</p>
        </div>
      )}
    </div>
  );
}
export default CitizenTracker;