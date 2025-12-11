// backend/server.js (FINAL VERSION - WITH GLOBAL ERROR HANDLER)
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import Routes
const complaintRoutes = require('./routes/complaints');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON request bodies
app.use('/uploads', express.static('uploads')); // Serve uploaded photos

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB Connected Successfully'))
    .catch(err => console.log('MongoDB Connection Error:', err));

// Basic Test Route
app.get('/', (req, res) => {
    res.send('Municipality Complaint System API is running!');
});

// Route Handlers
app.use('/api/complaints', complaintRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/stats', require('./routes/stats'));

// --- CRITICAL ADDITION: GLOBAL ERROR HANDLER ---
// This middleware catches unhandled errors and prints the stack trace,
// which is essential for diagnosing the final HTTP 500 crash.
app.use((err, req, res, next) => {
    // Log the error stack for debugging
    console.error(err.stack);
    // Send a generic 500 response to the client
    res.status(500).send({ message: 'Internal Server Error' });
});
// ------------------------------------------------

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});