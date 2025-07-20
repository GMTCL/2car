const express = require('express');
const router = express.Router();
const controller = require('../../controllers/admins/ContractController');
const multer = require('multer');
const path = require('path');

// ตั้งค่า multer สำหรับอัพโหลดไฟล์
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../../public/contracts'));
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});
const upload = multer({ storage });

router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', upload.single('contract'), controller.create);
router.put('/:id', upload.single('contract'), controller.update);
router.delete('/:id', controller.delete);

module.exports = router; 