const HotDealModel = require("../../models/admins/HotDealModel");

const HotDealController = {};

// Create new hot deal
HotDealController.create = async (req, res) => {
    HotDealModel.create(req, (error, data) => {
        if (error) {
            return res.status(400).json({ error });
        }
        res.status(201).json(data);
    });
};

// Get all hot deals
HotDealController.getAll = async (req, res) => {
    HotDealModel.getAll(req, (error, data) => {
        if (error) {
            return res.status(400).json({ 
                success: false, 
                message: error 
            });
        }
        res.json({
            success: true,
            data: data
        });
    });
};

// Get hot deal by ID
HotDealController.getById = async (req, res) => {
    HotDealModel.getById(req, (error, data) => {
        if (error) {
            return res.status(404).json({ 
                success: false, 
                message: error 
            });
        }
        res.json({
            success: true,
            data: data
        });
    });
};

// Update hot deal
HotDealController.update = async (req, res) => {
    HotDealModel.update(req, (error, data) => {
        if (error) {
            return res.status(400).json({ error });
        }
        res.json(data);
    });
};

// Delete hot deal
HotDealController.delete = async (req, res) => {
    HotDealModel.delete(req, (error, data) => {
        if (error) {
            return res.status(404).json({ error });
        }
        res.json(data);
    });
};

module.exports = HotDealController; 