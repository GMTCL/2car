var Model = require('../../models/admins/MenuModel')

exports.getMenu = (req, res) => {
    Model.getMenu(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
}

exports.getMenuWithRolePermissions = (req, res) => {
    Model.getMenuWithRolePermissions(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
}

exports.addLocationMenu = (req, res) => {
    Model.addLocationMenu(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
}

