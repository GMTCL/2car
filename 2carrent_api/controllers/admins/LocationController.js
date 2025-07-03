const Model = require('../../models/admins/LocationModel');

exports.getLocation = async (req, res) => {
    try {
        Model.getAll(req, (error, data) => {
            if (error) {
                console.error('Error in getLocation:', error);
                return res.status(500).json({
                    status: 'error',
                    message: error
                });
            }
            res.status(200).json({
                status: 'success',
                data: data
            });
        });
    } catch (error) {
        console.error('Error in getLocation:', error);
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

exports.getLocationById = async (req, res) => {
    try {
        Model.getById(req, (error, data) => {
            if (error) {
                console.error('Error in getLocationById:', error);
                return res.status(404).json({
                    status: 'error',
                    message: error
                });
            }
            res.status(200).json({
                status: 'success',
                data: data
            });
        });
    } catch (error) {
        console.error('Error in getLocationById:', error);
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

exports.createLocation = async (req, res) => {
    try {
        Model.create(req, (error, data) => {
            if (error) {
                console.error('Error in createLocation:', error);
                return res.status(500).json({
                    status: 'error',
                    message: error
                });
            }
            res.status(201).json({
                status: 'success',
                data: data
            });
        });
    } catch (error) {
        console.error('Error in createLocation:', error);
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

exports.updateLocation = async (req, res) => {
    try {
        Model.update(req, (error, data) => {
            if (error) {
                console.error('Error in updateLocation:', error);
                return res.status(404).json({
                    status: 'error',
                    message: error
                });
            }
            res.status(200).json({
                status: 'success',
                data: data
            });
        });
    } catch (error) {
        console.error('Error in updateLocation:', error);
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

exports.deleteLocation = async (req, res) => {
    try {
        Model.delete(req, (error, data) => {
            if (error) {
                console.error('Error in deleteLocation:', error);
                return res.status(404).json({
                    status: 'error',
                    message: error
                });
            }
            res.status(200).json({
                status: 'success',
                data: data
            });
        });
    } catch (error) {
        console.error('Error in deleteLocation:', error);
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

