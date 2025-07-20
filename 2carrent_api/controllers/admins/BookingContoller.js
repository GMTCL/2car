const BookingModel = require('../../models/admins/BookingModel');

exports.getAll = (req, res) => {
    BookingModel.getAll(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, response: data });
        }
    });
};

exports.getById = (req, res) => {
    BookingModel.getById(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
};

exports.create = (req, res) => {
    BookingModel.create(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
};

exports.update = (req, res) => {
    BookingModel.update(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
};

exports.delete = (req, res) => {
    BookingModel.delete(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
};

// New methods for booking status management
exports.updateStatus = (req, res) => {
    BookingModel.updateStatus(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
};

exports.approveBooking = (req, res) => {
    BookingModel.approveBooking(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
};

exports.rejectBooking = (req, res) => {
    BookingModel.rejectBooking(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
};

exports.completeBooking = (req, res) => {
    BookingModel.completeBooking(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
};

exports.cancelBooking = (req, res) => {
    BookingModel.cancelBooking(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
};

exports.getPendingBookings = (req, res) => {
    BookingModel.getPendingBookings(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, response: data });
        }
    });
};

exports.getBookingStats = (req, res) => {
    BookingModel.getBookingStats(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
};

exports.getByCarId = (req, res) => {
    BookingModel.getByCarId(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, response: data });
        }
    });
};

exports.checkCarAvailability = (req, res) => {
    BookingModel.checkCarAvailability(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
};

