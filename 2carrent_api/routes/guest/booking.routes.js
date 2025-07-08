const express = require('express');
const router = express.Router();
const GuestBookingController = require('../../controllers/guest/BookingController');

// Guest booking routes (no authentication required for public booking)
router.post('/create', GuestBookingController.create);
router.post('/check-availability', GuestBookingController.checkCarAvailability);
router.get('/:booking_code', GuestBookingController.getByBookingCode);
router.post('/calculate-price', GuestBookingController.calculatePrice);

module.exports = router; 