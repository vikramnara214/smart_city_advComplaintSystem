// frontend/src/components/LandingPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
    return (
        <div className="landing-container">
            <header className="landing-header">
                <h1>Municipality Services Portal</h1>
                <p>Connecting Citizens and Local Government</p>
            </header>

            <div className="role-selection-container">
                {/* CITIZEN CARD */}
                <div className="role-card citizen-card">
                    <div className="card-icon">👥</div>
                    <h2>Citizen Portal</h2>
                    <p>File complaints, track status, and engage with your municipality.</p>
                    <div className="card-actions">
                        <Link to="/citizen/login" className="action-btn primary-btn">Login / Register</Link>
                        <Link to="/citizen/track" className="action-btn secondary-btn">Track Anonymous</Link>
                    </div>
                </div>

                {/* MUNICIPALITY CARD */}
                <div className="role-card admin-card">
                    <div className="card-icon">🏛️</div>
                    <h2>Municipality Staff</h2>
                    <p>Manage complaints, update statuses, and view department reports.</p>
                    <div className="card-actions">
                        <Link to="/login" className="action-btn admin-btn">Staff Login</Link>
                    </div>
                </div>
            </div>

            <footer className="landing-footer">
                <p>&copy; {new Date().getFullYear()} Local Municipality. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default LandingPage;
