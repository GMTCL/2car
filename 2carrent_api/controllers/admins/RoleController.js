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

