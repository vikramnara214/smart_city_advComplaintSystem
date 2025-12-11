// frontend/src/components/AdminSidebar.jsx
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './AdminSidebar.css';

function AdminSidebar({ onLogout }) {
    const navigate = useNavigate();

    const handleLogoutClick = (e) => {
        e.preventDefault();
        onLogout();
        navigate('/login');
    };

    return (
        <div className="admin-sidebar">
            <div className="sidebar-header">
                <h3>Municipality Admin</h3>
            </div>

            <nav className="sidebar-nav">
                <NavLink
                    to="/municipality/dashboard"
                    className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}
                >
                    Dashboard
                </NavLink>
                <NavLink
                    to="/municipality/pending"
                    className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}
                >
                    Pending Cases
                </NavLink>
                <NavLink
                    to="/municipality/completed"
                    className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}
                >
                    Completed Cases
                </NavLink>
                <NavLink
                    to="/municipality/rejected"
                    className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}
                >
                    Rejected Cases
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <button onClick={handleLogoutClick} className="logout-btn">
                    Logout
                </button>
            </div>
        </div>
    );
}

export default AdminSidebar;
