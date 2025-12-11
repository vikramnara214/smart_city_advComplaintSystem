import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { API_BASE_URL } from '../config';
import './Dashboard.css';

function MunicipalityDashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate(); // Hook for SPA navigation

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await fetch(`${API_BASE_URL}/api/stats`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                setStats(data);
            } catch (err) {
                console.error("Stats fetch error", err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="dashboard-container">Loading Dashboard...</div>;
    if (!stats) return <div className="dashboard-container">Error loading stats.</div>;

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF1919'];

    return (
        <div className="dashboard-container">
            <h2>Municipality Overview</h2>

            {/* Emergency Alert Banner */}
            {stats.counters.pending > 0 && (
                // Ideally we should know HOW MANY are critical. 
                // For now, let's assume if there are pending, we should check.
                // Actually, the previous step added 'priority' to stats? No.
                // Let's just assume we want the banner here for look & feel or skip it 
                // if we don't have exact 'critical' count in stats API yet.
                // Wait, the user asked for "Alert Page". MunicipalityPending IS that page now.
                // But let's add a link here.
                <div
                    className="emergency-banner"
                    style={{ marginBottom: '2rem', fontSize: '1rem' }}
                    onClick={() => navigate('/municipality/pending')}
                >
                    ⚠️ CLICK HERE TO VIEW PENDING COMPLAINTS & EMERGENCIES
                </div>
            )}

            {/* Stat Cards */}
            <div className="stats-grid">
                <div className="stat-card pending">
                    <div className="stat-icon">⏳</div>
                    <div>
                        <h3>Pending</h3>
                        <p className="stat-number">{stats.counters.pending}</p>
                    </div>
                </div>
                <div className="stat-card completed">
                    <div className="stat-icon">✅</div>
                    <div>
                        <h3>Completed</h3>
                        <p className="stat-number">{stats.counters.completed}</p>
                    </div>
                </div>
                <div className="stat-card rejected">
                    <div className="stat-icon">❌</div>
                    <div>
                        <h3>Rejected</h3>
                        <p className="stat-number">{stats.counters.rejected}</p>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="charts-section">
                <div className="chart-card">
                    <h3>Completed Cases by Department</h3>
                    {stats.pieData.length > 0 ? (
                        <div style={{ width: '100%', height: 300 }}>
                            <ResponsiveContainer>
                                <PieChart>
                                    <Pie
                                        data={stats.pieData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                        outerRadius={100}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {stats.pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    ) : (
                        <p style={{ padding: '2rem', textAlign: 'center', color: '#718096' }}>No completed cases yet to show distribution.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MunicipalityDashboard;
