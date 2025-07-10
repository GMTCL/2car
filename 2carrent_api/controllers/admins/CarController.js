const fs = require("fs");
const path = require("path");
var Model = require("../../models/admins/CarModels");
const baseUrl = process.env.BASE_IMG || 'http://localhost:7200';

// Add this helper function at the top of the file
const isImageFile = (file) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/jpg"];
  return allowedTypes.includes(file.mimetype);
};

// เพิ่ม helper สร้างโฟลเดอร์ car_model ถ้ายังไม่มี
const ensureCarModelDir = () => {
  const uploadDir = path.join(__dirname, '../../public/car_model');
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
};

exports.create = [
  async (req, res) => {
    try {
      console.log('Create car request body:', req.body);
      console.log('Create car request files:', req.files);
      
      // Handle multiple image uploads
      let imagePaths = [];
      if (req.files) {
        ensureCarModelDir(); // <-- สร้างโฟลเดอร์ก่อน
        console.log('Available files:', Object.keys(req.files));
        
        // Handle different possible file field names
        const fileFields = ['images[]', 'images', 'image'];
        let images = [];
        
        for (const fieldName of fileFields) {
          if (req.files[fieldName]) {
            images = Array.isArray(req.files[fieldName]) 
              ? req.files[fieldName] 
              : [req.files[fieldName]];
            console.log(`Found images in field '${fieldName}':`, images.length);
            break;
          }
        }
        
        console.log('Processing images:', images.length);
        
        for (const image of images) {
          if (isImageFile(image)) {
            const imageName = "/car_model/" + Date.now() + "_" + Math.random().toString(36).substring(2) + ".jpg";
            console.log('Saving image:', imageName);
            await image.mv("./public" + imageName);
            imagePaths.push(imageName);
          }
        }
      }
      
      // Set image_path as JSON string of image paths
      req.body.image_path = imagePaths.length > 0 ? JSON.stringify(imagePaths) : JSON.stringify([]);
      
      Model.create(req, (err, data) => {
        if (err) {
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
      console.log('Update car request body:', req.body);
      console.log('Update car request files:', req.files);
      
      // Get existing data first to preserve old images if no new images are uploaded
      const existingData = await new Promise((resolve, reject) => {
        Model.getById(req, (err, data) => {
          if (err) {
            console.error('Error getting existing data:', err);
            reject(err);
          } else {
            console.log('Existing car data:', data);
            resolve(data);
          }
        });
      });
      
      // Handle multiple image uploads
      let imagePaths = [];
      if (req.files) {
        ensureCarModelDir(); // <-- สร้างโฟลเดอร์ก่อน
        console.log('Available files:', Object.keys(req.files));
        
        // Handle different possible file field names
        const fileFields = ['images[]', 'images', 'image'];
        let images = [];
        
        for (const fieldName of fileFields) {
          if (req.files[fieldName]) {
            images = Array.isArray(req.files[fieldName]) 
              ? req.files[fieldName] 
              : [req.files[fieldName]];
            console.log(`Found images in field '${fieldName}':`, images.length);
            break;
          }
        }
        
        console.log('Processing images:', images.length);
        
        for (const image of images) {
          if (isImageFile(image)) {
            const imageName = "/car_model/" + Date.now() + "_" + Math.random().toString(36).substring(2) + ".jpg";
            console.log('Saving image:', imageName);
            await image.mv("./public" + imageName);
            imagePaths.push(imageName);
          }
        }
      }
      
      // Set image_path as JSON string of image paths
      if (imagePaths.length > 0) {
        req.body.image_path = JSON.stringify(imagePaths);
        console.log('New images saved:', imagePaths);
      } else {
        // Keep existing image_path if no new images are uploaded
        if (existingData.image_path && existingData.image_path.length > 0) {
          // Convert back to relative paths for storage
          const relativePaths = existingData.image_path.map(url => {
            const baseUrlPattern = new RegExp(`^${baseUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
            return url.replace(baseUrlPattern, '');
          });
          req.body.image_path = JSON.stringify(relativePaths);
          console.log('Keeping existing images:', relativePaths);
        } else {
          // If no existing images and no new images, set empty array
          req.body.image_path = JSON.stringify([]);
          console.log('No images to keep, setting empty array');
        }
      }
      
      Model.update(req, (err, data) => {
        if (err) {
          console.error('Model update error:', err);
          res.status(500).send({ status: false, msg: err.toString() });
        } else {
          console.log('Update successful:', data);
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
