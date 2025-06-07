const fs = require('fs');
const path = require('path');
var Model = require('../../models/admins/CategoryModel')

const isImageFile = (file) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
    return allowedTypes.includes(file.mimetype);
};

exports.create = [
    async (req, res) => {
        try {
            // Handle file upload
            let imagePath = null;
            if (req.files && req.files.image) {
                const file = req.files.image;

                // Create directory if it doesn't exist
                const uploadDir = path.join(__dirname, '../../public/category');
                if (!fs.existsSync(uploadDir)) {
                    fs.mkdirSync(uploadDir, { recursive: true });
                }

                // Generate unique filename
                const timestamp = new Date().getTime();
                const filename = `${timestamp}_${file.name}`;
                const savepath = `/category/${filename}`;
                const fullPath = path.join(__dirname, '../../public', savepath);

                // Move file
                try {
                    await file.mv(fullPath);
                    imagePath = savepath;
                } catch (err) {
                    console.error('File upload error:', err);
                    return res.status(500).send({ 
                        status: false, 
                        msg: 'Error uploading file' 
                    });
                }
            }
            
            const categoryData = {
                category_name: req.body.category_name,
                image_path: imagePath || '', // Set empty string if no image
                is_active: parseInt(req.body.is_active) || 1 
            };

            // Create category
            Model.create({ body: categoryData }, (err, data) => {
                if (err) {
                    // If there's an error and we uploaded a file, try to delete it
                    if (imagePath) {
                        const filePath = path.join(__dirname, '../../public', imagePath);
                        fs.unlink(filePath, (unlinkErr) => {
                            if (unlinkErr) console.error('Error deleting file:', unlinkErr);
                        });
                    }
                    
                    return res.status(500).send({ 
                        status: false, 
                        msg: err.toString() 
                    });
                }

                res.status(200).send({ 
                    status: true, 
                    data,
                    msg: 'Category created successfully' 
                });
            });
        } catch (err) {
            console.error('Create category error:', err);
            res.status(500).send({ 
                status: false, 
                msg: err.toString() 
            });
        }
    },
];

exports.getAll = [
    (req, res) => {
        Model.getAll(req, (err, data) => {
            if (err) {
                res.status(500).send({ status: false, msg: err.toString() });
            } else {
                res.status(200).send({ status: true, data });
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

exports.update = [
    async (req, res) => {
        try {
            // Handle file upload
            let imagePath = null;
            if (req.files && req.files.image) {
                const file = req.files.image;

                // Create directory if it doesn't exist
                const uploadDir = path.join(__dirname, '../../public/category');
                if (!fs.existsSync(uploadDir)) {
                    fs.mkdirSync(uploadDir, { recursive: true });
                }

                // Generate unique filename
                const timestamp = new Date().getTime();
                const filename = `${timestamp}_${file.name}`;
                const savepath = `/category/${filename}`;
                const fullPath = path.join(__dirname, '../../public', savepath);

                // Move file
                try {
                    await file.mv(fullPath);
                    imagePath = savepath;
                } catch (err) {
                    console.error('File upload error:', err);
                    return res.status(500).send({ 
                        status: false, 
                        msg: 'Error uploading file' 
                    });
                }
            }

            // Prepare data for database
            const categoryData = {
                category_name: req.body.category_name,
                is_active: parseInt(req.body.is_active) || 1 // Ensure is_active is a number
            };

            // Add image path if new image was uploaded
            if (imagePath) {
                categoryData.image_path = imagePath;
            }

            // Update category
            Model.update({ body: categoryData, params: req.params }, (err, data) => {
                if (err) {
                    // If there's an error and we uploaded a file, try to delete it
                    if (imagePath) {
                        const filePath = path.join(__dirname, '../../public', imagePath);
                        fs.unlink(filePath, (unlinkErr) => {
                            if (unlinkErr) console.error('Error deleting file:', unlinkErr);
                        });
                    }
                    
                    return res.status(500).send({ 
                        status: false, 
                        msg: err.toString() 
                    });
                }

                res.status(200).send({ 
                    status: true, 
                    data,
                    msg: 'Category updated successfully' 
                });
            });
        } catch (err) {
            console.error('Update category error:', err);
            res.status(500).send({ 
                status: false, 
                msg: err.toString() 
            });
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

