const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { verifyToken } = require('../middleware/auth');

// @route   POST /api/auth/register
// @desc    Register user
// @access  Public
router.post('/register', authController.register);

// @route   POST /api/auth/login
// @desc    Login user & get token
// @access  Public
router.post('/login', authController.login);

router.post('/facebook', authController.facebook);

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get('/me', verifyToken, authController.getCurrentUser);

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', verifyToken, authController.updateProfile);

// @route   PUT /api/auth/change-password
// @desc    Change user password
// @access  Private
router.put('/change-password', verifyToken, authController.changePassword);

// @route   POST /api/auth/logout
// @desc    Logout user
// @access  Private
router.post('/logout', verifyToken, authController.logout);

// @route   GET /api/auth/bookings
// @desc    Get user bookings
// @access  Private
router.get('/bookings', verifyToken, authController.getUserBookings);

// @route   GET /api/auth/bookings/:bookingCode
// @desc    Get user booking by booking code
// @access  Private
router.get('/bookings/:bookingCode', verifyToken, authController.getUserBookingByCode);

// @route   PUT /api/auth/bookings/:bookingCode/cancel
// @desc    Cancel user booking
// @access  Private
router.put('/bookings/:bookingCode/cancel', verifyToken, authController.cancelUserBooking);

module.exports = router; 