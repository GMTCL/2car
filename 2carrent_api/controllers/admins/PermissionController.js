var Model = require('../../models/admins/PermissionModel')

exports.getPermission = (req, res) => {
    Model.getPermission(req, (err, data) => {
        if (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        } else {
            res.status(200).send({ status: true, data });
        }
    });
}

