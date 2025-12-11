// backend/middleware/auth.js (FINAL & CORRECT)

const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Get token from the standard Authorization header
  const authHeader = req.header('Authorization');

  // Check for the standard 'Bearer <token>' format
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    // 401: Unauthorized (No token or bad format)
    return res.status(401).json({ msg: 'No token or invalid format, authorization denied' });
  }
  
  // Extract the token (removes 'Bearer ')
  const token = authHeader.split(' ')[1];

  // Verify token
  try {
    // Verifies the token using the secret key from the environment variables
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Add user from payload to the request object (so routes know who is logged in)
    req.user = decoded.user;
    next(); // Proceed to the route handler (e.g., /api/complaints/pending)
  } catch (err) {
    // 401: Token is not valid (expired or tampered)
    res.status(401).json({ msg: 'Token is not valid' });
  }
};