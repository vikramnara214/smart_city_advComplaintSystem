// frontend/src/App.jsx (Refactored for Separate Clean Interfaces)
import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
// Components
import LandingPage from './components/LandingPage';
import CitizenForm from './components/CitizenForm';
import CitizenTracker from './components/CitizenTracker';
import CitizenHistory from './components/CitizenHistory'; // New
import CitizenProfile from './components/CitizenProfile'; // New
import Login from './components/Login';
import CitizenLogin from './components/CitizenLogin'; // New
import CitizenRegister from './components/CitizenRegister'; // New
import MunicipalityPending from './components/MunicipalityPending';
import MunicipalityCompleted from './components/MunicipalityCompleted';
import MunicipalityDashboard from './components/MunicipalityDashboard';
import MunicipalityRejected from './components/MunicipalityRejected';
import AdminSidebar from './components/AdminSidebar';
import Navbar from './components/Navbar';
// Styles
import './App.css';

// --- 1. Helpher Components / Layouts ---

// Protected Route Wrapper
const ProtectedRoute = ({ element }) => {
  const token = localStorage.getItem('token');
  return token ? element : <Navigate to="/login" replace />;
};

// Citizen Layout (Header + Content)
const CitizenLayout = ({ children }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/citizen/login');
  };

  return (
    <div className="citizen-layout">
      <nav className="citizen-nav" style={{ padding: '1rem', background: '#fff', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <Link to="/" style={{ textDecoration: 'none', fontWeight: 'bold', fontSize: '1.2rem', color: '#2d3748' }}>Citizen Portal</Link>
          <Link to="/citizen/file" style={{ textDecoration: 'none', color: '#4a5568' }}>File Complaint</Link>
          <Link to="/citizen/history" style={{ textDecoration: 'none', color: '#4a5568' }}>History</Link>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to="/citizen/profile" style={{ textDecoration: 'none', fontWeight: 'bold', color: '#007bff' }}>My Profile</Link>
          <button onClick={handleLogout} style={{ border: '1px solid #e53e3e', background: 'none', color: '#e53e3e', padding: '0.25rem 0.75rem', borderRadius: '4px', cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </nav>
      <div className="content-container">
        {children}
      </div>
    </div>
  );
};

// Admin Layout (Sidebar + Content)
const AdminLayout = ({ children, isAuthenticated, onLogout }) => (
  <div className="admin-layout" style={{ display: 'flex' }}>
    <AdminSidebar onLogout={onLogout} />
    <div className="content-container" style={{ marginLeft: '250px', width: 'calc(100% - 250px)', padding: '2rem' }}>
      {children}
    </div>
  </div>
);


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  }

  return (
    <>
      <Routes>
        {/* --- 1. LANDING PAGE (Root) --- */}
        <Route path="/" element={<LandingPage />} />

        {/* --- 2. CITIZEN ROUTES --- */}
        <Route path="/citizen/login" element={<CitizenLogin />} />
        <Route path="/citizen/register" element={<CitizenRegister />} />

        <Route path="/citizen/file" element={
          <CitizenLayout>
            <CitizenForm />
          </CitizenLayout>
        } />
        <Route path="/citizen/history" element={
          <CitizenLayout>
            <CitizenHistory />
          </CitizenLayout>
        } />
        <Route path="/citizen/profile" element={
          <CitizenLayout>
            <CitizenProfile />
          </CitizenLayout>
        } />
        <Route path="/citizen/track" element={
          <CitizenLayout>
            <CitizenTracker />
          </CitizenLayout>
        } />

        {/* --- 3. MUNICIPALITY AUTH --- */}
        <Route path="/login" element={
          // Login page usually doesn't need the main nav either, just a back button
          <Login setIsAuthenticated={setIsAuthenticated} />
        } />

        {/* --- 4. PROTECTED ADMIN ROUTES --- */}
        <Route
          path="/municipality/dashboard"
          element={
            <ProtectedRoute element={
              <AdminLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}>
                <MunicipalityDashboard />
              </AdminLayout>
            } />
          }
        />
        <Route
          path="/municipality/pending"
          element={
            <ProtectedRoute element={
              <AdminLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}>
                <MunicipalityPending />
              </AdminLayout>
            } />
          }
        />
        <Route
          path="/municipality/completed"
          element={
            <ProtectedRoute element={
              <AdminLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}>
                <MunicipalityCompleted />
              </AdminLayout>
            } />
          }
        />
        <Route
          path="/municipality/rejected"
          element={
            <ProtectedRoute element={
              <AdminLayout isAuthenticated={isAuthenticated} onLogout={handleLogout}>
                <MunicipalityRejected />
              </AdminLayout>
            } />
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;