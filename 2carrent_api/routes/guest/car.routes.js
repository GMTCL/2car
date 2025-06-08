const express = require('express');
const router = express.Router();
const carController = require('../../controllers/guest/CarController');

// Get all cars
router.get('/', carController.getAll);

// Get car by ID
router.get('/:id', carController.getById);

module.exports = router; 