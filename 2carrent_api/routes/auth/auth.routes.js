const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../../models/User');
const authController = require('../../controllers/auth.controller');
const { verifyToken } = require('../../middleware/auth');

// Register new user
router.post('/register', authController.register);

// Login user
router.post('/login', authController.login);

// Auth routes
router.post('/facebook', authController.facebook);
router.get('/me', verifyToken, authController.getCurrentUser);
router.put('/profile', verifyToken, authController.updateProfile);
router.post('/logout', verifyToken, authController.logout);

// User bookings route
router.get('/bookings', verifyToken, authController.getUserBookings);

module.exports = router; 