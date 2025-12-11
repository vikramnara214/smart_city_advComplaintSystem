// backend/routes/complaints.js
const express = require('express');
const Complaint = require('../models/Complaint'); // <-- Complaint Model
const { classifyComplaint, classifyPriority } = require('../utils/classifier'); // <-- Auto-Detection Logic
const upload = require('../utils/upload'); // <-- Multer Local Disk Upload Middleware
const auth = require('../middleware/auth'); // <-- JWT Authentication Middleware
const router = express.Router();

// ----------------------------------------------------------------------
// 1. COMPLAINT SUBMISSION (Public or Authenticated)
// ----------------------------------------------------------------------
// We use a helper function to conditionally check auth but not block guest uploads
const optionalAuth = async (req, res, next) => {
    const authHeader = req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) return next(); // No token, proceed as guest

    try {
        const token = authHeader.split(' ')[1];
        const decoded = require('jsonwebtoken').verify(token, process.env.JWT_SECRET);
        req.user = decoded.user;
        next();
    } catch (err) {
        next(); // Invalid token, just proceed as guest
    }
};

router.post('/upload', optionalAuth, upload.single('photo'), async (req, res) => {
    try {
        const { description, citizenName } = req.body;

        // req.file.path is now the LOCAL path (e.g., 'uploads/1678234...-image.jpg')
        const photoUrl = req.file ? req.file.path : null;

        // Auto-detect the department tag AND priority
        const departmentTag = classifyComplaint(description);
        const priority = classifyPriority(description);

        const newComplaint = new Complaint({
            description,
            citizenName,
            photoUrl: photoUrl,
            departmentTag,
            priority,
            status: 'Pending',
            citizenId: req.user ? req.user.id : null // Link to user if logged in
        });

        const savedComplaint = await newComplaint.save();

        res.status(201).json({
            _id: savedComplaint._id,
            description: savedComplaint.description,
            departmentTag: savedComplaint.departmentTag,
            priority: savedComplaint.priority
        });

    } catch (error) {
        console.error('Complaint submission error:', error);
        res.status(500).json({ message: error.message || 'Error processing complaint.' });
    }
});

// Custom Sort Function for MongoDB: Critical > High > Normal
// Since Mongoose sort() is simple, we might rely on client-side sort OR better,
// We map priority to numbers? Or just let client handle it?
// Actually, simple string sort "Critical" < "High" < "Normal" alphabetically is wrong (C < H < N).
// Wait, C < H < N works alphabetically?
// Critical (C) comes before High (H). High (H) comes before Normal (N).
// So 'Ascending' sort on string field 'priority' would give Critical -> High -> Normal.
// Let's try .sort({ priority: 1, createdAt: -1 }).

// ----------------------------------------------------------------------
// 2. SECURED ROUTE: Get All Pending Complaints (Municipality Dashboard)
// ----------------------------------------------------------------------
router.get('/pending', auth, async (req, res) => {
    try {
        const pendingComplaints = await Complaint.find({ status: { $in: ['Pending', 'In Progress'] } })
            .populate('citizenId', 'username email address')
            .sort({ priority: 1, createdAt: -1 }); // 'Critical' < 'High' < 'Normal' (Ascending works!)
        res.json(pendingComplaints);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ----------------------------------------------------------------------
// 3. CITIZEN ROUTE: Get My Complaints
// ----------------------------------------------------------------------
router.get('/my-complaints', auth, async (req, res) => {
    try {
        console.log('--- GET /my-complaints ---');
        console.log('User ID:', req.user.id);

        const myComplaints = await Complaint.find({ citizenId: req.user.id }).sort({ createdAt: -1 });
        console.log('Found complaints:', myComplaints.length);

        res.json(myComplaints);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error fetching history' });
    }
});

// ----------------------------------------------------------------------
// 4. SECURED ROUTE: Get All Completed Complaints (Municipality Archive)
// ----------------------------------------------------------------------
router.get('/completed', auth, async (req, res) => {
    try {
        const completedComplaints = await Complaint.find({ status: 'Completed' })
            .populate('citizenId', 'username email address')
            .sort({ createdAt: -1 });
        res.json(completedComplaints);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ----------------------------------------------------------------------
// 4.5. SECURED ROUTE: Get All Rejected Complaints
// ----------------------------------------------------------------------
router.get('/rejected', auth, async (req, res) => {
    try {
        const rejectedComplaints = await Complaint.find({ status: 'Rejected' })
            .populate('citizenId', 'username email address')
            .sort({ createdAt: -1 });
        res.json(rejectedComplaints);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// ----------------------------------------------------------------------
// 5. PUBLIC ROUTE: Get Single Complaint by ID (Generic handler must be last GET)
// ----------------------------------------------------------------------
router.get('/:id', async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id);
        if (!complaint) {
            return res.status(404).json({ message: 'Complaint not found' });
        }
        res.json(complaint);
    } catch (error) {
        res.status(500).json({ message: 'Invalid ID format or server error' });
    }
});

// ----------------------------------------------------------------------
// 5. SECURED ROUTE: Update Complaint Status (Municipality Action)
// ----------------------------------------------------------------------
router.put('/:id/status', auth, async (req, res) => {
    try {
        const { status, resolutionNote } = req.body; // Expects 'In Progress', 'Completed', 'Rejected' + optional note

        const updateData = { status };
        if (resolutionNote) {
            updateData.resolutionNote = resolutionNote;
        }

        const updatedComplaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true } // Returns the updated document
        );

        if (!updatedComplaint) {
            return res.status(404).json({ message: 'Complaint not found' });
        }
        res.json(updatedComplaint);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;