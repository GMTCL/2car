var Model = require('../../models/admins/AuthModel')

exports.login = [
    (req, res) => {
        Model.login(req, (err, data) => {
            if (err) {
                console.error('Admin login error:', err);
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

exports.checkToken = [
    (req, res) => {
        Model.checkToken(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

exports.logout = [
    (req, res) => {
        Model.logout(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

