const express = require('express');
const router = express.Router();
const carController = require('../../controllers/guest/CarController');

// Get all cars with query parameters
router.get('/', carController.getAll);

// Get car by category
router.get('/category/:category_id', carController.getByCategory);

// Get car by ID
router.get('/:car_model_id', carController.getById);

// Get cars by filter
router.post('/filter', carController.getByFilter);

module.exports = router; 