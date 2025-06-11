const fs = require('fs');
const path = require('path');
var Model = require('../../models/admins/CarModelModels')

// Add this helper function at the top of the file
const isImageFile = (file) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
    return allowedTypes.includes(file.mimetype);
};

exports.create = [
    (req, res) => {
        try {
            req.body["cover_image"] = null;
            if (req.files) {
                let mvFile = req.files.image;
                let imgname = new Date().getTime();
                const savepath = "/car_model/" + imgname + ".jpg";
                mvFile.mv("./public" + savepath);
                req.body["cover_image"] = savepath;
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
            req.body["cover_image"] = null;
            if (req.files) {
                let mvFile = req.files.image;
                let imgname = new Date().getTime();
                const savepath = "/car_model/" + imgname + ".jpg";
                mvFile.mv("./public" + savepath);
                req.body["cover_image"] = savepath;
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
exports.getByCategory = [
    (req, res) => {
        Model.getByCategory(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

exports.getByFilter = [
    (req, res) => {
        Model.getByFilter(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
            }
        });
    },
];

