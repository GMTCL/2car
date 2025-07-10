const fs = require('fs');
const path = require('path');
var Model = require('../../models/admins/CarModelModels');
const { log } = require('console');

// Add this helper function at the top of the file
const isImageFile = (file) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
    return allowedTypes.includes(file.mimetype);
};

exports.create = [
    (req, res) => {
        try {
            req.body["cover_image"] = null;
            req.body["image_path"] = JSON.stringify([]); // Always initialize as empty array
            
            if (req.files) {
                // ✅ รูปภาพหลัก
                if (req.files.image) {
                    let mvFile = req.files.image;
                    let imgname = Date.now();
                    const savepath = `/car_model/${imgname}.jpg`;
                    
                    // Create directory if it doesn't exist
                    const uploadDir = path.join(__dirname, '../../public/car_model');
                    if (!fs.existsSync(uploadDir)) {
                        fs.mkdirSync(uploadDir, { recursive: true });
                    }
                    
                    mvFile.mv(`./public${savepath}`);
                    req.body["cover_image"] = savepath;
                    console.log('Image saved to:', savepath);
                }

                // ✅ รูปภาพหลายรูป
                if (req.files.imageMuti) {
                    let imageList = [];
                    // หากมีเพียง 1 รูป มันจะไม่เป็น array
                    let files = Array.isArray(req.files.imageMuti)
                        ? req.files.imageMuti
                        : [req.files.imageMuti];

                    files.forEach((file, idx) => {
                        let imgname = `${Date.now()}_${idx}`;
                        const savepath = `/car_model/${imgname}.jpg`;
                        file.mv(`./public${savepath}`);
                        imageList.push(savepath);
                    });

                    // ใส่เข้า body หรือบันทึกตามที่ต้องการ
                    req.body["image_path"] = JSON.stringify(imageList);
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
    async (req, res) => {
        try {
            console.log('=== UPDATE CAR MODEL REQUEST ===');
            console.log('Request method:', req.method);
            console.log('Request URL:', req.url);
            console.log('Request headers:', req.headers);
            console.log('Request body:', req.body);
            console.log('Request files:', req.files ? Object.keys(req.files) : 'No files');
            if (req.files) {
                Object.keys(req.files).forEach(key => {
                    console.log(`File ${key}:`, {
                        name: req.files[key].name,
                        size: req.files[key].size,
                        mimetype: req.files[key].mimetype,
                        tempFilePath: req.files[key].tempFilePath
                    });
                });
            }
            console.log('Request params:', req.params);

            // Get existing data first to preserve old image if no new image is uploaded
            const existingData = await new Promise((resolve, reject) => {
                Model.getById(req, (err, data) => {
                    if (err) {
                        console.error('Error getting existing data:', err);
                        reject(err);
                    } else {
                        console.log('Existing data:', data);
                        resolve(data);
                    }
                });
            });

            console.log('=== PROCESSING IMAGES ===');

            // Only update cover_image if new image is uploaded
            if (req.files && req.files.image) {
                console.log('Processing cover image upload...');
                console.log('Cover image file details:', {
                    name: req.files.image.name,
                    size: req.files.image.size,
                    mimetype: req.files.image.mimetype,
                    tempFilePath: req.files.image.tempFilePath
                });
                
                let mvFile = req.files.image;
                let imgname = new Date().getTime();
                const savepath = "/car_model/" + imgname + ".jpg";
                
                // Create directory if it doesn't exist
                const uploadDir = path.join(__dirname, '../../public/car_model');
                if (!fs.existsSync(uploadDir)) {
                    fs.mkdirSync(uploadDir, { recursive: true });
                }
                
                try {
                    await mvFile.mv("./public" + savepath);
                    req.body["cover_image"] = savepath;
                    console.log('Cover image saved successfully:', savepath);
                } catch (moveError) {
                    console.error('Error moving cover image file:', moveError);
                    throw moveError;
                }
            } else {
                console.log('No new cover image uploaded, preserving existing...');
                // Keep existing cover_image if no new image is uploaded
                // But only if it's a valid relative path (not a malformed URL)
                if (existingData.cover_image) {
                    const baseUrl = process.env.BASE_IMG || 'http://localhost:7200';
                    let relativePath = existingData.cover_image;
                    
                    // Check if it's already a relative path (starts with /)
                    if (relativePath.startsWith('/')) {
                        req.body["cover_image"] = relativePath;
                        console.log('Keeping existing cover_image (already relative):', relativePath);
                    } else if (relativePath.startsWith(baseUrl)) {
                        // Convert full URL to relative path
                        relativePath = relativePath.replace(baseUrl, '');
                        req.body["cover_image"] = relativePath;
                        console.log('Keeping existing cover_image (converted to relative):', relativePath);
                    } else {
                        // If it's malformed, don't keep it
                        console.log('Skipping malformed cover_image:', relativePath);
                        req.body["cover_image"] = null;
                    }
                }
            }

            // Handle multiple images
            if (req.files && req.files.imageMuti) {
                console.log('Processing multiple images upload...');
                console.log('Multiple images files:', {
                    isArray: Array.isArray(req.files.imageMuti),
                    count: Array.isArray(req.files.imageMuti) ? req.files.imageMuti.length : 1
                });
                
                let imageList = [];
                let files = Array.isArray(req.files.imageMuti) 
                    ? req.files.imageMuti 
                    : [req.files.imageMuti];

                console.log(`Processing ${files.length} multiple images...`);

                for (const file of files) {
                    console.log('Processing file:', {
                        name: file.name,
                        size: file.size,
                        mimetype: file.mimetype
                    });
                    
                    let imgname = `${Date.now()}_${Math.random().toString(36).substring(2)}`;
                    const savepath = `/car_model/${imgname}.jpg`;
                    
                    try {
                        await file.mv(`./public${savepath}`);
                        imageList.push(savepath);
                        console.log('Multiple image saved:', savepath);
                    } catch (moveError) {
                        console.error('Error moving multiple image file:', moveError);
                        throw moveError;
                    }
                }

                req.body["image_path"] = JSON.stringify(imageList);
                console.log('All multiple images saved:', imageList);
            } else {
                console.log('No new multiple images uploaded, preserving existing...');
                // Keep existing image_path if no new images are uploaded
                // Convert full URLs back to relative paths for storage
                if (existingData.image_path && existingData.image_path.length > 0) {
                    const baseUrl = process.env.BASE_IMG || 'http://localhost:7200';
                    // existingData.image_path is already an array from the model
                    const relativePaths = existingData.image_path.map(url => {
                        if (typeof url === 'string') {
                            // Check if it's already a relative path
                            if (url.startsWith('/')) {
                                return url;
                            } else if (url.startsWith(baseUrl)) {
                                return url.replace(baseUrl, '');
                            } else {
                                // If it's malformed, skip it
                                console.log('Skipping malformed image_path URL:', url);
                                return null;
                            }
                        }
                        return url;
                    }).filter(path => path !== null); // Remove null entries
                    
                    req.body["image_path"] = JSON.stringify(relativePaths);
                    console.log('Keeping existing image_path (converted to relative):', relativePaths);
                } else {
                    req.body["image_path"] = JSON.stringify([]);
                }
            }

            console.log('=== FINAL REQUEST BODY ===');
            console.log('Final req.body:', req.body);
            console.log('Cover image in final body:', req.body.cover_image);
            console.log('Image path in final body:', req.body.image_path);

            Model.update(req, (err, data) => {
                if (err) {
                    console.error('Model update error:', err);
                    res.status(500).send({ status: false, msg: err.toString() });
                } else {
                    console.log('Update successful, returned data:', data);
                    console.log('Cover image in returned data:', data.cover_image);
                    console.log('Image path in returned data:', data.image_path);
                    res.status(200).send({ status: true, data });
                }
            });
        } catch (err) {
            console.error('Update car model error:', err);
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

