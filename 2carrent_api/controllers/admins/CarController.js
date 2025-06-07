const fs = require('fs');
const path = require('path');
var Model = require('../../models/admins/CarModels')

exports.create = [
    (req, res) => {
        try {
            req.body["image_path"] = null;
            if (req.files) {
                let mvFile = req.files.image;
                let imgname = new Date().getTime();
                const savepath = "/car/" + imgname + ".jpg";
                mvFile.mv("./public" + savepath);
                req.body["image_path"] = savepath;
            }
            Model.create(req, (err, data) => {
                if (err) {
                    res.status(500).send({ status: false, msg: err.toString() });
                } else {
                    res.status(200).send({ status: true, data });
                }
            });
        } catch (err) {
            res.status(500).send(err);
        }
    },
];

exports.getAll = [
    (req, res) => {
        Model.getAll(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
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

// Update the exports.update array
exports.update = [
    (req, res) => {
        try {
            req.body["image_path"] = null;
            if (req.files) {
                let mvFile = req.files.image;
                let imgname = new Date().getTime();
                const savepath = "/car/" + imgname + ".jpg";
                mvFile.mv("./public" + savepath);
                req.body["image_path"] = savepath;
            }
            Model.update(req, (err, data) => {
                if (err) {
                    res.status(500).send({ status: false, msg: err.toString() });
                } else {
                    res.status(200).send({ status: true, data });
                }
            });
        } catch (err) {
            res.status(500).send(err);
        }
    },
];

exports.delete = [
    (req, res) => {
        Model.delete(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

exports.getByCarModel = [
    (req, res) => {
        Model.getByCarModel(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

