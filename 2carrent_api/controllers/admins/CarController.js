const fs = require("fs");
const path = require("path");
var Model = require("../../models/admins/CarModels");

// Add this helper function at the top of the file
const isImageFile = (file) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/jpg"];
  return allowedTypes.includes(file.mimetype);
};

exports.create = [
  async (req, res) => {
    try {
      req.body.cover_image = null;
      req.body.image_detail = [];

      //Cover
      if (req.files && req.files.coverImage) {
        const cover = req.files.coverImage;
        if (!isImageFile(cover)) {
          return res.status(400).send({
            status: false,
            msg: "Only JPG, PNG and GIF images are allowed",
          });
        }
        const coverName = "/car/" + Date.now() + "_cover.jpg";
        await cover.mv("./public" + coverName);
        req.body.cover_image = coverName;
      }

      //Detail
      if (req.files && req.files.imageDetail) {
        const details = Array.isArray(req.files.imageDetail)
          ? req.files.imageDetail
          : [req.files.imageDetail];

        for (const file of details) {
          if (!isImageFile(file)) continue;
          const name =
            "/car/" +
            Date.now() +
            "_" +
            Math.random().toString(36).substring(2) +
            ".jpg";
          await file.mv("./public" + name);
          req.body.image_detail.push(name);
        }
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
  async (req, res) => {
    try {
      req.body.cover_image = null;
      req.body.image_detail = [];
      if (req.files && req.files.coverImage) {
        const cover = req.files.coverImage;
        if (!isImageFile(cover)) {
          return res
            .status(400)
            .send({ status: false, msg: "Invalid coverImage" });
        }
        const coverName = "/car/" + Date.now() + "_cover.jpg";
        await cover.mv("./public" + coverName);
        req.body.cover_image = coverName;
      }

      if (req.files && req.files.imageDetail) {
        const details = Array.isArray(req.files.imageDetail)
          ? req.files.imageDetail
          : [req.files.imageDetail];

        for (const file of details) {
          if (!isImageFile(file)) continue;
          const name =
            "/car/" +
            Date.now() +
            "_" +
            Math.random().toString(36).substring(2) +
            ".jpg";
          await file.mv("./public" + name);
          req.body.image_detail.push(name);
        }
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
