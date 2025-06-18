const express = require('express');
const router = express.Router();
const CategoryController = require('../../controllers/admins/CategoryController');
const { validateCreate, validateUpdate } = require('../../middleware/validators/categoryValidator');
const { verifyToken } = require('../../middleware/auth');

// Apply authentication middleware to all routes
// router.use(verifyToken);

// Create a new category
router.post('/', validateCreate, CategoryController.create);

// Get all categories
router.get('/', CategoryController.getAll);

// Get category by ID
router.get('/:category_id', CategoryController.getById);

// Update category
router.patch('/:category_id', validateUpdate, CategoryController.update);

// Delete category
router.delete('/:category_id', CategoryController.delete);

module.exports = router;
