// frontend/src/components/Navbar.jsx

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
    // Hook to allow programmatic navigation after logout
    const navigate = useNavigate(); 
    
    // Check if the JWT token is present in local storage
    const isAuthenticated = !!localStorage.getItem('token'); 

    const handleLogout = (e) => {
        e.preventDefault();
        localStorage.removeItem('token'); // Remove the token
        navigate('/login'); // Redirect to the login page
    };

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <Link to="/">
                    Local Municipality Complaints
                </Link>
            </div>
            <div className="navbar-links">
                
                {/* --- Public Links (Always Visible) --- */}
                <Link to="/">File Complaint</Link>
                <Link to="/track">Track Complaint</Link>

                {/* --- Conditional Links (Based on Admin Login Status) --- */}
                {isAuthenticated ? (
                    // --- Admin Menu: Visible when Logged In ---
                    <>
                        <Link to="/municipality/pending">Pending</Link>
                        <Link to="/municipality/completed">Completed</Link>
                        
                        {/* Logout Button */}
                        <a href="#" onClick={handleLogout} className="nav-logout">
                            Logout
                        </a>
                    </>
                ) : (
                    // --- Public Link: Visible when Logged Out ---
                    <Link to="/login">
                        Municipality Login
                    </Link>
                )}
            </div>
        </nav>
    );
}

export default Navbar;