const { body, validationResult } = require('express-validator');

exports.validateCreateCar = [
    body('car_model_id')
        .notEmpty()
        .withMessage('Car model ID is required')
        .isInt()
        .withMessage('Car model ID must be a number'),
    
    body('license_plate')
        .notEmpty()
        .withMessage('License plate is required')
        .isLength({ min: 5, max: 50 })
        .withMessage('License plate must be between 5 and 50 characters'),
    
    body('vin')
        .optional()
        .isLength({ min: 5, max: 50 })
        .withMessage('VIN must be between 5 and 50 characters'),
    
    body('is_active')
        .optional()
        .isBoolean()
        .withMessage('is_active must be a boolean value'),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                status: false, 
                errors: errors.array() 
            });
        }
        next();
    }
];

exports.validateUpdateCar = [
    body('car_model_id')
        .optional()
        .isInt()
        .withMessage('Car model ID must be a number'),
    
    body('license_plate')
        .optional()
        .isLength({ min: 5, max: 50 })
        .withMessage('License plate must be between 5 and 50 characters'),
    
    body('vin')
        .optional()
        .isLength({ min: 5, max: 50 })
        .withMessage('VIN must be between 5 and 50 characters'),
    
    body('is_active')
        .optional()
        .isBoolean()
        .withMessage('is_active must be a boolean value'),

    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ 
                status: false, 
                errors: errors.array() 
            });
        }
        next();
    }
]; 