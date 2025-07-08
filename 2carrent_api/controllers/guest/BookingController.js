const GuestBookingModel = require('../../models/guest/BookingModel');
const { validateCreateBooking } = require('../../middleware/validators/userValidator');

exports.create = [
    validateCreateBooking,
    (req, res) => {
        GuestBookingModel.create(req, (err, data) => {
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
        GuestBookingModel.checkCarAvailability(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

exports.getByBookingCode = [
    (req, res) => {
        GuestBookingModel.getByBookingCode(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

exports.calculatePrice = [
    (req, res) => {
        GuestBookingModel.calculatePrice(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
]; 