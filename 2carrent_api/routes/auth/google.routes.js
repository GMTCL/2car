const express = require('express');
const router = express.Router();
const controller = require('../../controllers/auth/GoogleAuthController');

router.post('/google', controller.googleAuth);

module.exports = router; 