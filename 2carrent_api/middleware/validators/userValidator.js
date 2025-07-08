const { body, validationResult } = require('express-validator');

// Common validation rules
const validateFields = (fields) => {
    const validations = [];

    // ตรวจสอบ firstName
    if (fields.includes('firstName')) {
        validations.push(body('firstName').notEmpty().withMessage('First name is required.'));
    }

    // ตรวจสอบ lastName
    if (fields.includes('lastName')) {
        validations.push(body('lastName').notEmpty().withMessage('Last name is required.'));
    }

    // ตรวจสอบ email
    if (fields.includes('email')) {
        validations.push(body('email').isEmail().withMessage('Invalid email format.'));
    }

    // ตรวจสอบ phone (หมายเลขโทรศัพท์ต้องมี 10 หลัก)
    if (fields.includes('phone')) {
        validations.push(body('phone')
            .isLength({ min: 10, max: 10 })
            .withMessage('Phone number must be 10 digits.')
            .matches(/^[0-9]+$/).withMessage('Phone number must contain only digits.'));
    }

    if (fields.includes('phone_number')) {
        validations.push(body('phone_number')
            .isLength({ min: 10, max: 10 })
            .withMessage('Phone number must be 10 digits.')
            .matches(/^[0-9]+$/).withMessage('Phone number must contain only digits.'));
    }

    // ตรวจสอบ password
    if (fields.includes('password')) {
        validations.push(body('password').isLength({ min: 4 }).withMessage('Password must be at least 4 characters long.'));
    }

    // ตรวจสอบ licensePlate (ต้องไม่ว่าง)
    if (fields.includes('licensePlate')) {
        validations.push(body('licensePlate')
            .notEmpty()
            .withMessage('License plate is required.')
            // .matches(/^[\u0E00-\u0E7Fa-zA-Z0-9-]+$/)
            // .withMessage('License plate format is invalid.')
        );
    }

    // ตรวจสอบ province (ต้องไม่ว่าง)
    if (fields.includes('province')) {
        validations.push(body('province').notEmpty().withMessage('Province is required.'));
    }

    // ตรวจสอบ locationId (ต้องเป็นตัวเลข)
    if (fields.includes('locationId')) {
        validations.push(body('locationId').isInt().withMessage('Location ID must be an integer.'));
    }

    // ตรวจสอบ startDate และ endDate (ต้องเป็นวันที่ที่ถูกต้อง)
    if (fields.includes('startDate')) {
        validations.push(body('startDate').isISO8601().withMessage('Start date must be a valid date.'));
    }
    if (fields.includes('endDate')) {
        validations.push(body('endDate').isISO8601().withMessage('End date must be a valid date.'));
    }

    // ตรวจสอบ id_card_number
    if (fields.includes('id_card_number')) {
        validations.push(body('id_card_number')
            .notEmpty().withMessage('ID card number is required.')
            .isLength({ min: 13, max: 13 }).withMessage('ID card number must be 13 digits.')
            .matches(/^[0-9]+$/).withMessage('ID card number must contain only digits.'));
    }

    // ตรวจสอบ id_card_expiry_date
    if (fields.includes('id_card_expiry_date')) {
        validations.push(body('id_card_expiry_date')
            .isISO8601().withMessage('ID card expiry date must be a valid date.'));
    }

    // ตรวจสอบ driver_license_number
    if (fields.includes('driver_license_number')) {
        validations.push(body('driver_license_number')
            .notEmpty().withMessage('Driver license number is required.')
            .matches(/^[0-9]+$/).withMessage('Driver license number must contain only digits.'));
    }

    // ตรวจสอบ driver_license_expiry_date
    if (fields.includes('driver_license_expiry_date')) {
        validations.push(body('driver_license_expiry_date')
            .isISO8601().withMessage('Driver license expiry date must be a valid date.'));
    }

    // ตรวจสอบ pickup_time
    if (fields.includes('pickup_time')) {
        validations.push(body('pickup_time')
            .notEmpty().withMessage('Pickup time is required.'));
    }

    // ตรวจสอบ pickup_location
    if (fields.includes('pickup_location')) {
        validations.push(body('pickup_location')
            .notEmpty().withMessage('Pickup location is required.'));
    }

    // ตรวจสอบ car_model_id
    if (fields.includes('car_model_id')) {
        validations.push(body('car_model_id')
            .isInt().withMessage('Car model ID must be an integer.'));
    }

    // ตรวจสอบ rental_days
    if (fields.includes('rental_days')) {
        validations.push(body('rental_days')
            .isInt({ min: 1 }).withMessage('Rental days must be at least 1.'));
    }

    // ตรวจสอบ rental_price_per_day
    if (fields.includes('rental_price_per_day')) {
        validations.push(body('rental_price_per_day')
            .isFloat({ min: 0 }).withMessage('Rental price must be a positive number.'));
    }

    return validations;
};

// Middleware for handling validation results
const handleValidation = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log('❌ Validation Errors:', errors.array());
        return res.status(400).json({
            status: false,
            errors: errors.array().map(err => ({ field: err.param, msg: err.msg })),
        });
    }
    next();
};

const validateCreateUser = [
    ...validateFields(['firstName', 'lastName', 'email', 'phone', 'password']),
    handleValidation,
];

const validateUserLogin = [
    ...validateFields(['email', 'password']),
    handleValidation,
];

const validateUserUpdate = [
    ...validateFields(['firstName', 'lastName', 'email', 'phone', 'password']),
    handleValidation,
];


const validateCheckLocation = [
    ...validateFields(['locationId', 'startDate', 'endDate']),
    handleValidation,
];

const validateCalculatorBooking = [
    ...validateFields(['locationId', 'startDate', 'endDate']),
    handleValidation,
];

const validateCreateBooking = [
    body('first_name').notEmpty().withMessage('First name is required.'),
    body('last_name').notEmpty().withMessage('Last name is required.'),
    body('phone_number').notEmpty().withMessage('Phone number is required.'),
    body('id_card_number').notEmpty().withMessage('ID card number is required.'),
    body('car_model_id').isInt().withMessage('Car model ID must be an integer.'),
    body('rental_start_date').isISO8601().withMessage('Rental start date must be a valid date.'),
    body('rental_end_date').isISO8601().withMessage('Rental end date must be a valid date.'),
    (req, res, next) => {
        console.log('🔍 validateCreateBooking - Request body:', req.body);
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            console.log('❌ Validation Errors:', errors.array());
            return res.status(400).json({
                status: false,
                errors: errors.array().map(err => ({ field: err.param, msg: err.msg })),
            });
        }
        console.log('✅ Validation passed');
        next();
    }
];

module.exports = {
    validateCreateUser,
    validateUserLogin,
    validateUserUpdate,
    validateCheckLocation,
    validateCalculatorBooking,
    validateCreateBooking
};
