const express = require('express');
const router = express.Router();
const controller = require('../../controllers/guest/CategoryController');

// Get all categories
router.get('/', controller.getAll);

// Get category by ID
router.get('/:id', controller.getById);

module.exports = router; 