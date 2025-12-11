// backend/routes/stats.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Complaint = require('../models/Complaint');

// ----------------------------------------------------------------------
// GET /api/stats (Protected)
// Returns dashboard metrics: Counts and Department distribution
// ----------------------------------------------------------------------
router.get('/', auth, async (req, res) => {
    try {
        // 1. Get Counters
        const totalPending = await Complaint.countDocuments({ status: { $in: ['Pending', 'In Progress'] } });
        const totalCompleted = await Complaint.countDocuments({ status: 'Completed' });
        const totalRejected = await Complaint.countDocuments({ status: 'Rejected' });

        // 2. Get Department Distribution for COMPLETED cases (as requested)
        const departmentStats = await Complaint.aggregate([
            { $match: { status: 'Completed' } },
            { $group: { _id: "$departmentTag", count: { $sum: 1 } } }
        ]);

        // Format for Recharts { name: 'Road', value: 10 }
        const pieData = departmentStats.map(item => ({
            name: item._id,
            value: item.count
        }));

        res.json({
            counters: {
                pending: totalPending,
                completed: totalCompleted,
                rejected: totalRejected
            },
            pieData
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error fetching stats' });
    }
});

module.exports = router;
