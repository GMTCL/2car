const Model = require('../../models/guest/CategoryModels');

exports.getAll = [
    async (req, res) => {
        try {
            const data = await Model.getAll(req);
            res.status(200).send({ status: true, response: data });
        } catch (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        }
    },
];

exports.getById = [
    async (req, res) => {
        try {
            const data = await Model.getById(req);
            res.status(200).send({ status: true, data });
        } catch (err) {
            res.status(500).send({ status: false, msg: err.toString() });
        }
    },
]; 