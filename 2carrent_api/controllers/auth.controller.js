const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const knex = require("../config/knex.config");
const { UserRole } = require("../enum");
// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
const UserFacebook = function (user) {

    this.password = user.password;
    this.email = user.email;
    this.role = "customer";
    this.last_name = user.last_name;
    this.first_name = user.first_name;
    this.profile_image = "sdsd"

};

const token = (id, email) => jwt.sign(
    {
        id: id,
        email: email,
        role: "customer"
    },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
);

exports.facebook = async (req, res) => {
    const userInfo = req.body.userInfo
    const hashedPassword = bcrypt.hashSync(userInfo.id + "_facebook", 10);
    const existingUser = await knex.knex("users").where("email", userInfo.email).first();
    if (!existingUser) {
        await knex.knex("users").insert({
            email: userInfo.email,
            password: hashedPassword,
            first_name: userInfo.firstName,
            last_name: userInfo.lastName,
            profile_image: userInfo.profileImage,
            role: "customer"
        });
        const toketas = token(userInfo.id, userInfo.email)
        // res.status(201).json(toketas)
        res.status(200).json({
            success: true,
            message: "เข้าสู่ระบบสำเร็จ",
            data: {
                token: toketas,
                user: {
                    id: userInfo.id,
                    username: userInfo.first_name,
                    email: userInfo.email,
                    role: "customer",
                    profile_image: userInfo.profileImage,
                }
            }
        });
    } else {
        const toketas = token(userInfo.id, userInfo.email)
        res.status(200).json({
            success: true,
            message: "เข้าสู่ระบบสำเร็จ",
            data: {
                token: toketas,
                user: {
                    id: userInfo.id,
                    username: userInfo.first_name,
                    email: userInfo.email,
                    role: "customer",
                    profile_image: userInfo.profileImage,
                }
            }
        });
    }
}

exports.register = async (req, res) => {
    try {
        const { password, email, role } = req.body;

        // Check if user exists
        const existingUser = await User.findByEmail(email);
        console.log(existingUser);
        if (existingUser.length > 0) {
            return res.status(400).json({
                success: false,
                message: "อีเมลนี้มีอยู่ในระบบแล้ว"
            });
        }

        // Create new user
        const newUser = new User({
            email,
            password,
            role: role || 'staff'

        });

        const user = await User.create(newUser);

        res.status(201).json({
            success: true,
            message: "สร้างบัญชีผู้ใช้สำเร็จ",
            data: {
                id: user.id,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง"
        });
    }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate request
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "กรุณากรอกชื่อผู้ใช้และรหัสผ่าน"
            });
        }

        // Find user
        const user = await User.findByEmail(email);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"
            });
        }

        // Check if user is active
        // if (user.status !== 'active') {
        //     return res.status(401).json({
        //         success: false,
        //         message: "บัญชีผู้ใช้ถูกระงับ กรุณาติดต่อผู้ดูแลระบบ"
        //     });
        // }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                message: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง"
            });
        }
        const upperText = user.role.toUpperCase();
        const roleId = UserRole[upperText];
        const data = await knex.knex("role_menu_permissions as rmp")
            .leftJoin("menus as m", function () {
                this.on("rmp.menu_id", "=", "m.id")
                    .andOn("rmp.role_id", "=", knex.knex.raw("?", [roleId]));
            })
            .select(
                "rmp.*",
                "m.href as menu_href",

            ).whereNotNull("m.id")
        // UserRole[]
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role,
                permission:data
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(200).json({
            success: true,
            message: "เข้าสู่ระบบสำเร็จ",
            data: {
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    role: user.role
                }
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง"
        });
    }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getCurrentUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "ไม่พบข้อมูลผู้ใช้"
            });
        }

        res.status(200).json({
            success: true,
            data: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                status: user.status
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง"
        });
    }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "ไม่พบข้อมูลผู้ใช้"
            });
        }

        // Update email if provided
        if (email) {
            user.email = email;
        }

        await user.save();

        res.status(200).json({
            success: true,
            message: "อัปเดตข้อมูลสำเร็จ",
            data: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง"
        });
    }
};

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
exports.changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "ไม่พบข้อมูลผู้ใช้"
            });
        }

        // Verify current password
        const isValidPassword = await bcrypt.compare(currentPassword, user.password);
        if (!isValidPassword) {
            return res.status(401).json({
                success: false,
                message: "รหัสผ่านปัจจุบันไม่ถูกต้อง"
            });
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        await user.save();

        res.status(200).json({
            success: true,
            message: "เปลี่ยนรหัสผ่านสำเร็จ"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง"
        });
    }
}; 