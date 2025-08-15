const fs = require("fs");
const path = require("path");
var Model = require("../../models/admins/CarModels");
const ImageUtils = require("../../utils/imageUtils");

// Add this helper function at the top of the file
const isImageFile = (file) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/jpg"];
  return allowedTypes.includes(file.mimetype);
};

exports.create = [
  async (req, res) => {
    try {
      console.log('Create car request:', req.body);
      console.log('Files received:', req.files ? Object.keys(req.files) : 'No files');
      
      let imagePaths = [];
      
      // Handle multiple images uploaded as 'images[]'
      if (req.files && req.files['images[]']) {
        try {
          const savedPaths = await ImageUtils.saveImages(req.files['images[]'], 'car', 'car');
          imagePaths = savedPaths;
        } catch (error) {
          return res.status(400).send({
            status: false,
            msg: error.message
          });
        }
      }
      
      // Handle single cover image if provided
      if (req.files && req.files.cover_image) {
        try {
          const savedPath = await ImageUtils.saveImage(req.files.cover_image, 'car', 'cover');
          imagePaths.unshift(savedPath); // Add cover image at the beginning
        } catch (error) {
          return res.status(400).send({
            status: false,
            msg: error.message
          });
        }
      }
      
      // Store images as JSON string in database
      req.body.image_path = ImageUtils.stringifyImagePaths(imagePaths);
      
      Model.create(req, (err, data) => {
        if (err) {
          // If database operation fails, clean up uploaded images
          if (imagePaths.length > 0) {
            ImageUtils.deleteImages(imagePaths);
          }
          res.status(500).send({ status: false, msg: err.toString() });
        } else {
          res.status(200).send({ status: true, data });
        }
      });
    } catch (err) {
      console.error('Create car error:', err);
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
      console.log('Update car request:', req.body);
      console.log('Files received:', req.files ? Object.keys(req.files) : 'No files');
      
      let imagePaths = [];
      
      // Handle multiple images uploaded as 'images[]'
      if (req.files && req.files['images[]']) {
        try {
          const savedPaths = await ImageUtils.saveImages(req.files['images[]'], 'car', 'car');
          imagePaths = savedPaths;
        } catch (error) {
          return res.status(400).send({
            status: false,
            msg: error.message
          });
        }
      }
      
      // Handle single cover image if provided
      if (req.files && req.files.cover_image) {
        try {
          const savedPath = await ImageUtils.saveImage(req.files.cover_image, 'car', 'cover');
          imagePaths.unshift(savedPath); // Add cover image at the beginning
        } catch (error) {
          return res.status(400).send({
            status: false,
            msg: error.message
          });
        }
      }
      
      // Only update image_path if new images were uploaded
      if (imagePaths.length > 0) {
        // Get existing car data to clean up old images
        Model.getById(req, (err, existingCar) => {
          if (!err && existingCar && existingCar.image_path) {
            const existingPaths = ImageUtils.parseImagePaths(existingCar.image_path);
            ImageUtils.deleteImages(existingPaths);
          }
        });
        
        req.body.image_path = ImageUtils.stringifyImagePaths(imagePaths);
      }
      
      Model.update(req, (err, data) => {
        if (err) {
          // If database operation fails, clean up uploaded images
          if (imagePaths.length > 0) {
            ImageUtils.deleteImages(imagePaths);
          }
          res.status(500).send({ status: false, msg: err.toString() });
        } else {
          res.status(200).send({ status: true, data });
        }
      });
    } catch (err) {
      console.error('Update car error:', err);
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
