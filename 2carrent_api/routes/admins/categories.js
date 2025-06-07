const express = require('express');
const router = express.Router();
const CategoryController = require('../../controllers/admins/CategoryController');
const { validateCreate, validateUpdate } = require('../../middleware/validators/categoryValidator');

// Create a new category
router.post('/', validateCreate, CategoryController.create);

// Get all categories
router.get('/', CategoryController.getAll);

// Get category by ID
router.get('/:id', CategoryController.getById);

// Update category
router.put('/:id', validateUpdate, CategoryController.update);

// Delete category
router.delete('/:id', CategoryController.delete);

module.exports = router;
