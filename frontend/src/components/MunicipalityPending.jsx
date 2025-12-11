// frontend/src/components/MunicipalityPending.jsx
import React, { useState, useEffect } from 'react';
import ComplaintCard from './ComplaintCard';
import './Dashboard.css';
import { API_BASE_URL } from '../config';

function MunicipalityPending() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_BASE_URL}/api/complaints/pending`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        setComplaints(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  const handleStatusUpdate = (updatedComplaint) => {
    setComplaints(complaints.filter(c => c._id !== updatedComplaint._id));
  };

  if (loading) return <div className="dashboard-container"><p>Loading Pending Complaints...</p></div>;

  // Filter and Group Logic
  // 1. Extract Criticals regardless of Dept
  const criticalComplaints = complaints.filter(c => c.priority === 'Critical');

  // 2. The rest (Non-Critical)
  const normalComplaints = complaints.filter(c => c.priority !== 'Critical');

  // 3. Group Non-Criticals by Department
  const groupedByDept = normalComplaints.reduce((acc, complaint) => {
    const dept = complaint.departmentTag || 'Other';
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(complaint);
    return acc;
  }, {});

  // Sort Departments alphabetically for consistency
  const sortedDepts = Object.keys(groupedByDept).sort();

  return (
    <div className="dashboard-container">
      <h2 style={{ marginBottom: '2rem' }}>Pending Cases Management</h2>

      {/* SECTION 1: CRITICAL ALERTS */}
      {criticalComplaints.length > 0 && (
        <div style={{ marginBottom: '3rem' }}>
          <div className="emergency-banner">
            <span>🚨 EMERGENCY ACTION REQUIRED ({criticalComplaints.length})</span>
          </div>
          <div className="complaints-grid">
            {criticalComplaints.map(complaint => (
              <ComplaintCard
                key={complaint._id}
                complaint={complaint}
                onStatusUpdate={handleStatusUpdate}
              />
            ))}
          </div>
        </div>
      )}

      {/* SECTION 2: DEPARTMENT GROUPS */}
      {sortedDepts.length === 0 && criticalComplaints.length === 0 && (
        <p>No pending complaints founded. Good job!</p>
      )}

      {sortedDepts.map(dept => (
        <div key={dept} style={{ marginBottom: '2.5rem' }}>
          <h3 style={{
            borderBottom: '2px solid #e2e8f0',
            paddingBottom: '0.5rem',
            color: '#4a5568',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <span style={{ background: '#edf2f7', padding: '5px 10px', borderRadius: '50px', fontSize: '0.9rem' }}>
              {groupedByDept[dept].length}
            </span>
            {dept} Department
          </h3>
          <div className="complaints-grid">
            {groupedByDept[dept].map(complaint => (
              <ComplaintCard
                key={complaint._id}
                complaint={complaint}
                onStatusUpdate={handleStatusUpdate}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default MunicipalityPending;