const HotDealModel = require("../../models/admins/HotDealModel");

const GuestHotDealController = {};

// Get all active hot deals for public access
GuestHotDealController.getAll = async (req, res) => {
    // Add is_active=1 to query to only get active deals
    req.query.is_active = 1;
    
    HotDealModel.getAll(req, (error, data) => {
        if (error) {
            return res.status(400).json({ 
                success: false, 
                message: error 
            });
        }
        
        // HotDealModel.getAll returns { data: [...], pagination: {...} }
        // We want to send { success: true, data: [...] }
        const hotDeals = data?.data || [];
        
        res.json({
            success: true,
            data: hotDeals
        });
    });
};

// Get hot deal by ID for public access
GuestHotDealController.getById = async (req, res) => {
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

module.exports = GuestHotDealController; 