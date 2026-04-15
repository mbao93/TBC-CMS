'use strict';

const jwt = require('jsonwebtoken');
const config = require('../config/dbconfig'); // Import your configuration
const { User } = require('../models'); // Import your user model

async function loginMiddleware(req, res, next) {
  try {
    // Extract the token from the request headers or wherever it's sent
    const token = req.headers.authorization;

    // Verify the token using the secret key
    const decoded = jwt.verify(token, config.secretKey);

    // The decoded object now contains the payload (e.g., email)
    const userEmail = decoded.email;

    // Use the email to fetch the user from your database
    const user = await User.findOne({ Email: userEmail });

    if (!user) {
      // User not found, return an error
      return res.status(401).json({ error: 'Unauthorized' });
    }

    // Attach the user object to the request for use in route handlers
    req.user = user;

    // Continue to the next middleware or route handler
    next();
  } catch (error) {
    // Handle any errors (e.g., token expired, invalid token)
    console.error('Error in login middleware:', error);
    res.status(401).json({ error: 'Unauthorized' });
  }
}

module.exports = loginMiddleware;
