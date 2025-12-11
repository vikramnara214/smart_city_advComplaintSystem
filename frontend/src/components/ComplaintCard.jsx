// frontend/src/components/ComplaintCard.jsx
import React, { useState } from 'react';
import './ComplaintCard.css';
import { API_BASE_URL } from '../config';

function ComplaintCard({ complaint, onStatusUpdate }) {
  const [showRejectInput, setShowRejectInput] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  const handleUpdateStatus = async (status, note = null) => {
    if (status === 'Completed') {
      if (!window.confirm(`Mark complaint ID ${complaint._id.slice(-6)} as Completed?`)) return;
    }

    try {
      const token = localStorage.getItem('token');
      const body = { status };
      if (note) body.resolutionNote = note;

      const response = await fetch(`${API_BASE_URL}/api/complaints/${complaint._id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        onStatusUpdate({ ...complaint, status });
      } else {
        alert('Failed to update status.');
      }
    } catch (error) {
      console.error('Status update error:', error);
      alert('Network error.');
    }
  };

  const submitRejection = () => {
    if (!rejectionReason.trim()) return alert("Please provide a reason for rejection.");
    handleUpdateStatus('Rejected', rejectionReason);
  };

  return (
    <div className={`complaint-card ${complaint.priority === 'Critical' ? 'critical-alert-card' : ''}`}>
      <div className="card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <h3 className="card-id">ID: {complaint._id.slice(-6)}</h3>
          {complaint.priority === 'Critical' && (
            <span className="critical-badge">
              🚨 CRITICAL ALERT
            </span>
          )}
          {complaint.priority === 'High' && (
            <span style={{
              background: '#dd6b20', color: 'white', padding: '2px 8px',
              borderRadius: '4px', fontSize: '0.75rem', fontWeight: 'bold'
            }}>
              ⚡ HIGH PRIORITy
            </span>
          )}
        </div>

        <span className={`status-tag status-${complaint.status.replace(/\s+/g, '-').toLowerCase()}`}>
          {complaint.status}
        </span>
      </div>

      <p className="card-detail">
        <span className="label">Filed By:</span> <span className="value">{complaint.citizenName}</span>
      </p>

      {/* Show Address if available - citizenId is populated object now */}
      {
        complaint.citizenId &&
        complaint.citizenId.address &&
        complaint.description &&
        ['my house', 'my home', 'my street', 'near me', 'at home'].some(k => complaint.description.toLowerCase().includes(k)) && (
          <p className="card-detail" style={{ color: '#2d3748' }}>
            <span className="label">Home Address:</span>
            <span style={{ marginLeft: '5px', fontStyle: 'italic' }}>{complaint.citizenId.address}</span>
            <span style={{ fontSize: '0.75rem', color: '#718096', marginLeft: '10px' }}>(Auto-attached due to context)</span>
          </p>
        )
      }

      <p className="card-detail">
        <span className="label">Department:</span> <span className="value">{complaint.departmentTag}</span>
      </p>

      <div className="card-description-box" style={{
        background: complaint.priority === 'Critical' ? '#fff5f5' : '#f7fafc',
        borderLeft: complaint.priority === 'Critical' ? '4px solid #e53e3e' : '4px solid #4299e1',
        padding: '10px', margin: '15px 0', borderRadius: '4px'
      }}>
        <p style={{ margin: 0, color: '#2d3748', lineHeight: '1.5' }}>{complaint.description}</p>
      </div>

      {
        complaint.photoUrl && (
          <p className="card-detail photo-link">
            {/* Sanitize path for browser (replace backslashes with forward slashes) */}
            <span className="label">Photo:</span> <a href={`${API_BASE_URL}/${complaint.photoUrl.replace(/\\/g, '/')}`} target="_blank" rel="noopener noreferrer">View Image</a>
          </p>
        )
      }

      {/* Admin Actions */}
      <div className="card-actions">
        {complaint.status !== 'Completed' && complaint.status !== 'Rejected' && !showRejectInput && (
          <>
            <button
              className="btn-complete"
              onClick={() => handleUpdateStatus('Completed')}
            >
              Mark Completed
            </button>
            <button
              className="btn-reject"
              onClick={() => setShowRejectInput(true)}
            >
              Reject / Feedback
            </button>
          </>
        )}
      </div>

      {
        showRejectInput && (
          <div className="rejection-area">
            <label className="label" style={{ display: 'block', marginBottom: '5px' }}>Reason for Rejection / Feedback:</label>
            <textarea
              className="rejection-input"
              placeholder="E.g., Location unclear, Duplicate complaint..."
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className="btn-submit-reject" onClick={submitRejection}>Submit Feedback</button>
              <button
                style={{ background: 'none', border: 'none', color: '#718096', cursor: 'pointer' }}
                onClick={() => setShowRejectInput(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        )
      }
    </div >
  );
}

export default ComplaintCard;