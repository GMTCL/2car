const UserModels = require("../models/auth/UserModels");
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
    try {
        const userInfo = req.body.userInfo
        const hashedPassword = bcrypt.hashSync(userInfo.id + "_facebook", 10);
        const existingUser = await knex.knex("users").where("email", userInfo.email).first();
        
        let user;
        if (!existingUser) {
            // Create new user
            const [userId] = await knex.knex("users").insert({
                email: userInfo.email,
                password: hashedPassword,
                first_name: userInfo.firstName,
                last_name: userInfo.lastName,
                profile_image: userInfo.profileImage,
                role: "customer"
            });
            
            // Get the created user
            user = await knex.knex("users").where("id", userId).first();
        } else {
            user = existingUser;
        }

        // Generate token
        const toketas = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        // Save token to access_token table
        await knex.knex("access_token").insert({
            user_id: user.id,
            token: toketas,
            update_as: new Date()
        });

        res.status(200).json({
            success: true,
            message: "เข้าสู่ระบบสำเร็จ",
            data: {
                token: toketas,
                user: {
                    id: user.id,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email,
                    role: user.role,
                    profile_image: user.profile_image,
                }
            }
        });
    } catch (error) {
        console.error('Facebook login error:', error);
        res.status(500).json({
            success: false,
            message: "เกิดข้อผิดพลาดในการเข้าสู่ระบบ กรุณาลองใหม่อีกครั้ง"
        });
    }
}

exports.register = async (req, res) => {
    try {
        const { password, email, role, first_name, last_name, phone } = req.body;

        // Check if user exists
        const existingUser = await UserModels.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "อีเมลนี้มีอยู่ในระบบแล้ว"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create new user
        const newUser = {
            email,
            password: hashedPassword,
            role: role || 'customer',
            first_name: first_name || '',
            last_name: last_name || '',
            profile_image: null,
            is_google_user: 0,
            phone: phone || null
        };

        const user = await UserModels.create(newUser);

        res.status(201).json({
            success: true,
            message: "สร้างบัญชีผู้ใช้สำเร็จ",
            data: {
                id: user.id,
                email: user.email,
                role: user.role,
                first_name: user.first_name,
                last_name: user.last_name,
                phone: user.phone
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
        const user = await UserModels.findByEmail(email);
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

        // Save token to access_token table
        await knex.knex("access_token").insert({
            user_id: user.id,
            token: token,
            update_as: new Date()
        });

        res.status(200).json({
            success: true,
            message: "เข้าสู่ระบบสำเร็จ",
            data: {
                token,
                user: {
                    id: user.id,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email,
                    role: user.role,
                    profile_image: user.profile_image,
                    phone: user.phone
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
        const user = await UserModels.findByEmail(req.user.email);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "ไม่พบข้อมูลผู้ใช้"
            });
        }

        res.status(200).json({
            success: true,
            response: {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                role: user.role,
                profile_image: user.profile_image,
                phone: user.phone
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
        const { first_name, last_name, profile_image, phone } = req.body;
        const user = await UserModels.findByEmail(req.user.email);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "ไม่พบข้อมูลผู้ใช้"
            });
        }

        // Update user data
        const updatedUser = await UserModels.update(user.id, {
            first_name: first_name || user.first_name,
            last_name: last_name || user.last_name,
            profile_image: profile_image || user.profile_image,
            phone: phone || user.phone
        });

        res.status(200).json({
            success: true,
            message: "อัปเดตข้อมูลสำเร็จ",
            data: {
                id: updatedUser.id,
                first_name: updatedUser.first_name,
                last_name: updatedUser.last_name,
                email: updatedUser.email,
                role: updatedUser.role,
                profile_image: updatedUser.profile_image,
                phone: updatedUser.phone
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
        const user = await UserModels.findByEmail(req.user.email);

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
        const hashedPassword = await bcrypt.hash(newPassword, 12);
        
        // Update password in database
        await knex.knex("users")
            .where("id", user.id)
            .update({ password: hashedPassword });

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

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
exports.logout = async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        const knex = require('../config/knex.config');
        if (token) {
            // Remove token from access_token table
            await knex.knex("access_token")
                .where({ token: token })
                .del();
        }
        res.status(200).json({
            success: true,
            message: "ออกจากระบบสำเร็จ"
        });
    } catch (error) {
        console.error('Logout error:', error);
        res.status(500).json({
            success: false,
            message: "เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง"
        });
    }
};

// @desc    Get user booking by booking code
// @route   GET /api/auth/bookings/:bookingCode
// @access  Private
exports.getUserBookingByCode = async (req, res) => {
    try {
        const userId = req.user.id;
        const bookingCode = req.params.bookingCode;
        const knex = require('../config/knex.config');

        console.log('🔍 getUserBookingByCode - User ID:', userId, 'Booking Code:', bookingCode);

        // Get user information to verify booking ownership
        const user = await knex.knex("users")
            .select("email", "first_name", "last_name", "phone")
            .where("id", userId)
            .first();

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "ไม่พบข้อมูลผู้ใช้"
            });
        }

        // Get specific booking with car and location details
        const booking = await knex.knex("bookings")
            .select(
                "bookings.*",
                "car_models.car_model_name as car_name",
                "car_models.image_path as car_image",
                "car_models.price_per_day as car_price_per_day",
                "locations.location_name as location_name"
            )
            .leftJoin("car_models", "bookings.car_model_id", "car_models.car_model_id")
            .leftJoin("locations", "bookings.location_id", "locations.location_id")
            .where("bookings.booking_code", bookingCode)
            .where(function() {
                // Verify booking belongs to this user by matching their information
                this.where("bookings.phone_number", user.phone)
                    .orWhere(function() {
                        this.where("bookings.first_name", user.first_name)
                            .andWhere("bookings.last_name", user.last_name);
                    });
            })
            .first();

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "ไม่พบข้อมูลการจอง"
            });
        }

        // Determine status display
        let statusDisplay = booking.status;
        const now = new Date();
        const pickupDate = new Date(booking.rental_start_date);
        const returnDate = new Date(booking.rental_end_date);

        if (booking.status === 'confirmed') {
            if (now < pickupDate) {
                statusDisplay = 'upcoming';
            } else if (now >= pickupDate && now <= returnDate) {
                statusDisplay = 'active';
            } else if (now > returnDate) {
                statusDisplay = 'completed';
            }
        }

        // Format the booking data
        const formattedBooking = {
            id: booking.booking_id,
            booking_code: booking.booking_code,
            car_name: booking.car_name || 'ไม่ระบุ',
            car_image: booking.car_image ? booking.car_image.split(',') : [],
            car_price_per_day: booking.car_price_per_day,
            pickup_date: booking.rental_start_date,
            return_date: booking.rental_end_date,
            pickup_location: booking.pickup_location || booking.location_name || 'ไม่ระบุ',
            total_price: booking.total_price,
            status: statusDisplay,
            original_status: booking.status,
            booked_at: booking.created_at,
            pickup_time: booking.pickup_time,
            return_time: booking.return_time,
            rental_days: booking.rental_days,
            deposit_fee: booking.deposit_fee,
            delivery_fee: booking.delivery_fee,
            first_name: booking.first_name,
            last_name: booking.last_name,
            phone_number: booking.phone_number,
            id_card_number: booking.id_card_number,
            id_type: booking.id_type,
            notes: booking.notes
        };

        res.status(200).json({
            success: true,
            message: "ดึงข้อมูลการจองสำเร็จ",
            data: formattedBooking
        });
    } catch (error) {
        console.error('Get user booking by code error:', error);
        res.status(500).json({
            success: false,
            message: "เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง"
        });
    }
};

// @desc    Get user bookings
// @route   GET /api/auth/bookings
// @access  Private
exports.getUserBookings = async (req, res) => {
    try {
        const userId = req.user.id;
        const knex = require('../config/knex.config');

        console.log('🔍 getUserBookings - User ID:', userId);

        // Get user information to find their bookings
        const user = await knex.knex("users")
            .select("email", "first_name", "last_name", "phone")
            .where("id", userId)
            .first();

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "ไม่พบข้อมูลผู้ใช้"
            });
        }

        // Get user's bookings by matching their information
        const bookings = await knex.knex("bookings")
            .select(
                "bookings.*",
                "car_models.car_model_name as car_name",
                "car_models.image_path as car_image",
                "locations.location_name as location_name"
            )
            .leftJoin("car_models", "bookings.car_model_id", "car_models.car_model_id")
            .leftJoin("locations", "bookings.location_id", "locations.location_id")
            .where(function() {
                // Try to match by phone number or name
                this.where("bookings.phone_number", user.phone)
                    .orWhere(function() {
                        this.where("bookings.first_name", user.first_name)
                            .andWhere("bookings.last_name", user.last_name);
                    });
            })
            .orderBy("bookings.created_at", "desc");

        console.log('🔍 getUserBookings - Found bookings:', bookings.length);

        // Format the bookings data
        const formattedBookings = bookings.map(booking => {
            // Determine status display
            let statusDisplay = booking.status;
            const now = new Date();
            const pickupDate = new Date(booking.rental_start_date);
            const returnDate = new Date(booking.rental_end_date);

            if (booking.status === 'confirmed') {
                if (now < pickupDate) {
                    statusDisplay = 'upcoming';
                } else if (now >= pickupDate && now <= returnDate) {
                    statusDisplay = 'active';
                } else if (now > returnDate) {
                    statusDisplay = 'completed';
                }
            }

            return {
                id: booking.booking_id,
                booking_code: booking.booking_code,
                car_name: booking.car_name || 'ไม่ระบุ',
                car_image: booking.car_image ? booking.car_image.split(',')[0] : null,
                pickup_date: booking.rental_start_date,
                return_date: booking.rental_end_date,
                location: booking.pickup_location || booking.location_name || 'ไม่ระบุ',
                total_price: booking.total_price,
                status: statusDisplay,
                original_status: booking.status,
                booked_at: booking.created_at,
                pickup_time: booking.pickup_time,
                return_time: booking.return_time,
                rental_days: booking.rental_days,
                deposit_fee: booking.deposit_fee,
                delivery_fee: booking.delivery_fee,
                first_name: booking.first_name,
                last_name: booking.last_name,
                phone_number: booking.phone_number,
                id_card_number: booking.id_card_number
            };
        });

        res.status(200).json({
            success: true,
            message: "ดึงข้อมูลการจองสำเร็จ",
            data: formattedBookings
        });
    } catch (error) {
        console.error('Get user bookings error:', error);
        res.status(500).json({
            success: false,
            message: "เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง"
        });
    }
};

// @desc    Cancel user booking
// @route   PUT /api/auth/bookings/:bookingCode/cancel
// @access  Private
exports.cancelUserBooking = async (req, res) => {
    try {
        const userId = req.user.id;
        const bookingCode = req.params.bookingCode;
        const knex = require('../config/knex.config');

        console.log('🔍 cancelUserBooking - User ID:', userId, 'Booking Code:', bookingCode);

        // Get user information to verify booking ownership
        const user = await knex.knex("users")
            .select("email", "first_name", "last_name", "phone")
            .where("id", userId)
            .first();

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "ไม่พบข้อมูลผู้ใช้"
            });
        }

        // Find the booking
        const booking = await knex.knex("bookings")
            .where("booking_code", bookingCode)
            .where(function() {
                // Verify booking belongs to this user by matching their information
                this.where("bookings.phone_number", user.phone)
                    .orWhere(function() {
                        this.where("bookings.first_name", user.first_name)
                            .andWhere("bookings.last_name", user.last_name);
                    });
            })
            .first();

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "ไม่พบข้อมูลการจอง"
            });
        }

        // Check if booking can be cancelled
        if (booking.status === 'cancelled') {
            return res.status(400).json({
                success: false,
                message: "การจองนี้ถูกยกเลิกแล้ว"
            });
        }

        if (booking.status === 'completed') {
            return res.status(400).json({
                success: false,
                message: "ไม่สามารถยกเลิกการจองที่เสร็จสิ้นแล้ว"
            });
        }

        // Check if booking is too close to pickup date (e.g., within 24 hours)
        const now = new Date();
        const pickupDate = new Date(booking.rental_start_date);
        const hoursUntilPickup = (pickupDate - now) / (1000 * 60 * 60);

        if (hoursUntilPickup < 24) {
            return res.status(400).json({
                success: false,
                message: "ไม่สามารถยกเลิกการจองได้ เนื่องจากเหลือเวลาน้อยกว่า 24 ชั่วโมงก่อนวันรับรถ"
            });
        }

        // Update booking status to cancelled
        await knex.knex("bookings")
            .where("booking_id", booking.booking_id)
            .update({
                status: 'cancelled',
                updated_at: new Date()
            });

        res.status(200).json({
            success: true,
            message: "ยกเลิกการจองสำเร็จ"
        });
    } catch (error) {
        console.error('Cancel user booking error:', error);
        res.status(500).json({
            success: false,
            message: "เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง"
        });
    }
}; 