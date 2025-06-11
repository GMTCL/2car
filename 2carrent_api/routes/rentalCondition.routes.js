const express = require('express');
const router = express.Router();
const rentalConditionController = require('../controllers/rentalCondition.controller');

// Test API
router.get('/test', rentalConditionController.test);

// Get all items in a category
router.get('/:category', rentalConditionController.getByCategory);
// Add an item
router.post('/:category/items', rentalConditionController.addItem);
// Update an item
router.put('/items/:id', rentalConditionController.updateItem);
// Delete an item
router.delete('/items/:id', rentalConditionController.deleteItem);

module.exports = router; 