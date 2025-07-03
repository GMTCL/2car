const knex = require("../../config/knex.config").knex;
const path = require('path');
const fs = require('fs');

// Get admin profile
exports.getProfile = async (req, res) => {
    try {
        const adminId = req.user.id;
        
        const profile = await knex('users')
            .select('id', 'email', 'first_name', 'last_name', 'profile_image', 'role', 'created_at', 'updated_at')
            .where({ id: adminId })
            .first();

        if (!profile) {
            return res.status(404).json({
                status: false,
                message: "ไม่พบข้อมูลผู้ใช้"
            });
        }

        res.status(200).json({
            status: true,
            data: profile
        });
    } catch (error) {
        console.error('Error in getProfile:', error);
        res.status(500).json({
            status: false,
            message: "เกิดข้อผิดพลาดในการดึงข้อมูลโปรไฟล์"
        });
    }
};

// Update admin profile
exports.updateProfile = async (req, res) => {
    try {
        const adminId = req.user.id;
        const { first_name, last_name } = req.body;
        let profile_image = null;

        // Check if user exists
        const user = await knex('users')
            .where({ id: adminId })
            .first();

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "ไม่พบข้อมูลผู้ใช้"
            });
        }

        // Handle file upload if exists
        if (req.files && req.files.profile_image) {
            const file = req.files.profile_image;
            const uploadDir = path.join(__dirname, '../../public/uploads/profiles');
            
            // Create directory if it doesn't exist
            if (!fs.existsSync(uploadDir)) {
                fs.mkdirSync(uploadDir, { recursive: true });
            }

            // Generate unique filename
            const fileName = `${Date.now()}-${file.name}`;
            const filePath = path.join(uploadDir, fileName);

            // Move file to upload directory
            await file.mv(filePath);

            // Delete old profile image if exists
            if (user.profile_image) {
                const oldFilePath = path.join(__dirname, '../../public', user.profile_image);
                if (fs.existsSync(oldFilePath)) {
                    fs.unlinkSync(oldFilePath);
                }
            }

            profile_image = `/uploads/profiles/${fileName}`;
        }

        // Update profile
        await knex('users')
            .where({ id: adminId })
            .update({
                first_name,
                last_name,
                ...(profile_image && { profile_image }),
                updated_at: knex.fn.now()
            });

        // Get updated profile
        const updatedProfile = await knex('users')
            .select('id', 'email', 'first_name', 'last_name', 'profile_image', 'role', 'created_at', 'updated_at')
            .where({ id: adminId })
            .first();

        res.status(200).json({
            status: true,
            message: "อัพเดทโปรไฟล์สำเร็จ",
            data: updatedProfile
        });
    } catch (error) {
        console.error('Error in updateProfile:', error);
        res.status(500).json({
            status: false,
            message: "เกิดข้อผิดพลาดในการอัพเดทโปรไฟล์"
        });
    }
}; 