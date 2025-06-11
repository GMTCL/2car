const RentalCondition = require('../models/RentalCondition');

// Create a new rental condition
exports.create = async (req, res) => {
    try {
        const rentalCondition = new RentalCondition(req.body);
        await rentalCondition.save();
        res.status(201).json({
            status: true,
            data: rentalCondition
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message
        });
    }
};

// Get all rental conditions
exports.getAll = async (req, res) => {
    try {
        const { category, isActive } = req.query;
        const query = {};

        if (category) {
            query.category = category;
        }
        if (isActive !== undefined) {
            query.isActive = isActive === 'true';
        }

        const conditions = await RentalCondition.find(query)
            .sort({ category: 1, order: 1, 'subItems.order': 1 });

        res.json({
            status: true,
            data: conditions
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

// Get a single rental condition by ID
exports.getById = async (req, res) => {
    try {
        const condition = await RentalCondition.findById(req.params.id);
        if (!condition) {
            return res.status(404).json({
                status: false,
                message: 'Rental condition not found'
            });
        }
        res.json({
            status: true,
            data: condition
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

// Update a rental condition
exports.update = async (req, res) => {
    try {
        const condition = await RentalCondition.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!condition) {
            return res.status(404).json({
                status: false,
                message: 'Rental condition not found'
            });
        }
        res.json({
            status: true,
            data: condition
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message
        });
    }
};

// Delete a rental condition
exports.delete = async (req, res) => {
    try {
        const condition = await RentalCondition.findByIdAndDelete(req.params.id);
        if (!condition) {
            return res.status(404).json({
                status: false,
                message: 'Rental condition not found'
            });
        }
        res.json({
            status: true,
            message: 'Rental condition deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

// Add a sub-item to a rental condition
exports.addSubItem = async (req, res) => {
    try {
        const condition = await RentalCondition.findById(req.params.id);
        if (!condition) {
            return res.status(404).json({
                status: false,
                message: 'Rental condition not found'
            });
        }

        condition.subItems.push(req.body);
        await condition.save();

        res.json({
            status: true,
            data: condition
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message
        });
    }
};

// Update a sub-item
exports.updateSubItem = async (req, res) => {
    try {
        const { id, subItemId } = req.params;
        const condition = await RentalCondition.findById(id);

        if (!condition) {
            return res.status(404).json({
                status: false,
                message: 'Rental condition not found'
            });
        }

        const subItem = condition.subItems.id(subItemId);
        if (!subItem) {
            return res.status(404).json({
                status: false,
                message: 'Sub-item not found'
            });
        }

        Object.assign(subItem, req.body);
        await condition.save();

        res.json({
            status: true,
            data: condition
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message
        });
    }
};

// Delete a sub-item
exports.deleteSubItem = async (req, res) => {
    try {
        const { id, subItemId } = req.params;
        const condition = await RentalCondition.findById(id);

        if (!condition) {
            return res.status(404).json({
                status: false,
                message: 'Rental condition not found'
            });
        }

        condition.subItems.pull(subItemId);
        await condition.save();

        res.json({
            status: true,
            data: condition
        });
    } catch (error) {
        res.status(400).json({
            status: false,
            message: error.message
        });
    }
};

// Get all items in a category
exports.getByCategory = async (req, res) => {
    try {
        const { category } = req.params;
        const items = await RentalCondition.getByCategory(category);
        res.json({ status: true, data: items });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

// Add an item to a category
exports.addItem = async (req, res) => {
    try {
        const { category } = req.params;
        const { item } = req.body;
        if (!item) return res.status(400).json({ status: false, message: 'Item is required' });
        const result = await RentalCondition.addItem(category, item);
        res.json({ status: true, data: result });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

// Update an item in a category
exports.updateItem = async (req, res) => {
    try {
        const { id } = req.params;
        const { item } = req.body;
        if (!item) return res.status(400).json({ status: false, message: 'Item is required' });
        await RentalCondition.updateItem(id, item);
        res.json({ status: true });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

// Delete an item in a category
exports.deleteItem = async (req, res) => {
    try {
        const { id } = req.params;
        await RentalCondition.deleteItem(id);
        res.json({ status: true });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

//test api
exports.test = async (req, res) => {
    res.json({ status: true, message: 'Test API is working' });
};