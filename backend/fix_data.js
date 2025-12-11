// backend/fix_data.js
const mongoose = require('mongoose');
const Complaint = require('./models/Complaint');
require('dotenv').config();

const fixData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB');

        // 1. Fix the specific "electric wires" complaint
        const result = await Complaint.updateMany(
            { description: { $regex: /wire|electric|fallen/i } },
            { $set: { priority: 'Critical' } }
        );

        console.log(`Updated ${result.modifiedCount} complaints to Critical.`);

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

fixData();
