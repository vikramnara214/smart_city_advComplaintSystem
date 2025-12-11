// backend/routes/auth.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Citizen = require('../models/Citizen'); // Import Citizen Model
const router = express.Router();

// --- MUNICIPALITY/ADMIN AUTH ---

// 1. POST /api/auth/login - Handles user (Admin) login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    // Find the user by username
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    // Compare the provided password with the hashed password in the DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    // Create and sign a JWT token
    const payload = { user: { id: user.id, role: 'admin' } };
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5h' }, // Token expires in 5 hours
      (err, token) => {
        if (err) throw err;
        res.json({ token }); // Send the token back to the client
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error during login');
  }
});

// --- CITIZEN AUTH ---

// 2. POST /api/auth/register-citizen - Register a new citizen
router.post('/register-citizen', async (req, res) => {
  const { username, email, password } = req.body;

  try {
    let citizen = await Citizen.findOne({ email });
    if (citizen) {
      return res.status(400).json({ message: 'Citizen already exists' });
    }

    citizen = new Citizen({
      username,
      email,
      password
    });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    citizen.password = await bcrypt.hash(password, salt);

    await citizen.save();

    // Return token directly on register? Or just success? Let's return token for auto-login.
    const payload = { user: { id: citizen.id, role: 'citizen' } };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5h' },
      (err, token) => {
        if (err) throw err;
        res.json({ token, message: 'Citizen registered successfully' });
      }
    );

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error during registration');
  }
});

// 3. POST /api/auth/login-citizen - Citizen Login
router.post('/login-citizen', async (req, res) => {
  const { email, password } = req.body; // Login with email usually better for uniqueness

  try {
    const citizen = await Citizen.findOne({ email });
    if (!citizen) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const isMatch = await bcrypt.compare(password, citizen.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const payload = { user: { id: citizen.id, role: 'citizen' } };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5h' },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error during login');
  }
});



// 4. GET /api/auth/profile - Get Current Citizen Profile
// Note: Requires Auth Middleware (will add import)
router.get('/profile', require('../middleware/auth'), async (req, res) => {
  try {
    const citizen = await Citizen.findById(req.user.id).select('-password');
    res.json(citizen);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 5. PUT /api/auth/profile - Update Citizen Profile
router.put('/profile', require('../middleware/auth'), async (req, res) => {
  const { username, address, gender, phone } = req.body;
  try {
    let citizen = await Citizen.findById(req.user.id);
    if (!citizen) return res.status(404).json({ message: 'User not found' });

    if (address !== undefined) citizen.address = address;
    if (username !== undefined) citizen.username = username;
    if (gender !== undefined) citizen.gender = gender;
    if (phone !== undefined) citizen.phone = phone;

    await citizen.save();
    res.json(citizen);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// 6. PUT /api/auth/change-password - Change Password
router.put('/change-password', require('../middleware/auth'), async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  try {
    let citizen = await Citizen.findById(req.user.id);
    if (!citizen) return res.status(404).json({ message: 'User not found' });

    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, citizen.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Incorrect current password' });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    citizen.password = await bcrypt.hash(newPassword, salt);

    await citizen.save();
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
