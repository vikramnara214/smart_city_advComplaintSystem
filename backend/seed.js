// backend/seed.js (Run this file ONCE)
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

// Connect to the DB (use the same connection as server.js)
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('DB Connection for Seeding Success'))
    .catch(err => console.log('DB Connection Error:', err));

const seedUser = async () => {
    try {
        const username = 'municipality_admin';
        const password = 'securepassword123'; // CHANGE THIS TO A REAL SECURE PASSWORD

        // Check if user already exists
        if (await User.findOne({ username })) {
            console.log('Admin user already exists. Skipping creation.');
            return;
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create the user
        const newUser = new User({
            username: username,
            password: hashedPassword
        });
        await newUser.save();
        console.log('✅ Municipality Admin User Created Successfully.');

    } catch (error) {
        console.error('Error during user seeding:', error);
    } finally {
        mongoose.connection.close();
    }
};

seedUser();