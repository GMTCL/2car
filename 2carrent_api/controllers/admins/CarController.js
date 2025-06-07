const fs = require('fs');
const path = require('path');
var Model = require('../../models/admins/CarModels')

// Add this helper function at the top of the file
const isImageFile = (file) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
    return allowedTypes.includes(file.mimetype);
};

exports.create = [
    (req, res) => {
        try {
            req.body["image_path"] = null;
            if (req.files && req.files.image) {
                let mvFile = req.files.image;
                if (!isImageFile(mvFile)) {
                    return res.status(400).send({ 
                        status: false, 
                        msg: 'Only JPG, PNG and GIF images are allowed' 
                    });
                }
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
            res.status(500).send({ status: false, msg: err.toString() });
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
            if (req.files && req.files.image) {
                let mvFile = req.files.image;
                if (!isImageFile(mvFile)) {
                    return res.status(400).send({ 
                        status: false, 
                        msg: 'Only JPG, PNG and GIF images are allowed' 
                    });
                }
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
            res.status(500).send({ status: false, msg: err.toString() });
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

