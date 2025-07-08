var Model = require('../../models/admins/BookingModel')
const { validateCreateBooking } = require('../../middleware/validators/userValidator')

exports.create = [
    validateCreateBooking,
    (req, res) => {
        Model.create(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

exports.getAll = [
    (req, res) => {
        console.log('🔍 BookingController.getAll - Request query:', req.query);
        Model.getAll(req, (err, data) => {
            if (err) {
                console.error('❌ BookingController.getAll - Error:', err);
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                console.log('✅ BookingController.getAll - Success:', data);
                res.status(200).send({ status: true, response: data });
            }
        });
    },
];

exports.getById = [
    (req, res) => {
        Model.getById(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

exports.getByCarId = [
    (req, res) => {
        Model.getByCarId(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

exports.checkCarAvailability = [
    (req, res) => {
        Model.checkCarAvailability(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

exports.updateStatus = [
    (req, res) => {
        Model.updateStatus(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

exports.getBookingStats = [
    (req, res) => {
        Model.getBookingStats(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

