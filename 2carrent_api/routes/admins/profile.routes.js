const express = require('express');
const router = express.Router();
const profileController = require('../../controllers/admins/profile.controller');
const authMiddleware = require('../../middleware/auth');

// Get profile
router.get('/', authMiddleware.verifyToken, profileController.getProfile);

// Update profile
router.put('/', authMiddleware.verifyToken, profileController.updateProfile);

module.exports = router; 