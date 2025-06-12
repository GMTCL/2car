var Model = require('../../models/admins/RoleModel')

exports.getRole = (req, res) => {
    Model.getRole(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
}
exports.getById = (req, res) => {
    Model.getById(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
}
exports.create = (req, res) => {
    Model.create(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
}
exports.update = (req, res) => {
    Model.update(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
}
exports.delete = (req, res) => {
    Model.delete(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
}
exports.setPermission = (req, res) => {
    Model.setPermission(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
}

