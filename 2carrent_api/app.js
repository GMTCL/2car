process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

var express = require("express");
const cors = require("cors");
const morgan = require("morgan");
var bodyParser = require("body-parser");
const fileUpload = require("express-fileupload");
const {verifyRole} = require("./middleware/role.js");
const {verifyToken} = require("./middleware/auth.js");
const path = require('path');
require('dotenv').config()

var app = express();
var port = 7200;

app.listen(port, "0.0.0.0", () =>
  console.log(`server run listening on port ${port}`)
);

// CORS configuration - Simplified and more permissive for development
app.use(cors({
  origin: true, // Allow all origins in development
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
  credentials: true,
  preflightContinue: false,
  optionsSuccessStatus: 204

}));

// Security headers middleware
app.use((req, res, next) => {
  // Prevent clickjacking
  res.setHeader('X-Frame-Options', 'DENY');
  
  // Prevent MIME type sniffing
  res.setHeader('X-Content-Type-Options', 'nosniff');
  
  // Enable XSS protection
  res.setHeader('X-XSS-Protection', '1; mode=block');
  
  // Strict transport security (for HTTPS)
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  
  // Referrer policy
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // Content security policy
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://accounts.google.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://api.2carrent.com; frame-ancestors 'none';");
  
  next();
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan("dev"));

// Serve static files for images
app.use("/public", express.static(path.join(__dirname, "public")));

// Serve car_model images specifically
app.use("/car_model", express.static(path.join(__dirname, "public/car_model")));

// Serve category images specifically
app.use("/category", express.static(path.join(__dirname, "public/category")));


// Configure file upload
// app.use(fileUpload({
//   createParentPath: true,
//   limits: {
//     fileSize: 5 * 1024 * 1024 // 5MB max file size
//   },
//   abortOnLimit: true,
//   responseOnLimit: 'File size limit has been reached',
//   useTempFiles: true,
//   tempFileDir: '/tmp/',
//   debug: true
// }));

app.get("/", (req, res) =>
  res.send(`Hello Api Test Lisstenning On Port ${port}`)
);

// Admin routes
var admin_locarion = require('./routes/admins/location');
var admin_booking = require('./routes/admins/booking');
var admin_categories = require('./routes/admins/categories');
var admin_car_model = require('./routes/admins/carmodel');
var admin_car = require('./routes/admins/car');
var admin_hot_deal = require('./routes/admins/hotdeal');
const rentalConditionRoutes = require('./routes/rentalCondition.routes');
var admin_menu = require('./routes/admins/menu.routes')
var admin_role = require('./routes/admins/role.routes')
var admin_permission = require('./routes/admins/permission.routes')
var admin_profile = require('./routes/admins/profile.routes')
const contractAdminRoutes = require('./routes/admins/contract.routes');

// Guest routes
var guest_car = require('./routes/guest/car.routes');
const guestCategoryRoutes = require('./routes/guest/category.routes');
const guestHotDealRoutes = require('./routes/guest/hotdeal.routes');
const guestBookingRoutes = require('./routes/guest/booking.routes');

// Admin Auth routes
var adminAuthRoutes = require('./routes/admins/auth');

// Client/User routes
var authRoutes = require('./routes/auth');
const googleAuthRoutes = require('./routes/auth/google.routes');

// Package route
const packageRoutes = require('./routes/package/package.routes.js')

// Admin API routes
app.use('/api/v1/admins/auth', adminAuthRoutes);
app.use('/api/v1/admins/location',verifyRole, admin_locarion);
app.use('/api/v1/admins/booking', admin_booking);
app.use('/api/admin/bookings', admin_booking); // New route for backoffice
app.use('/api/v1/admins/categories', verifyToken, admin_categories);
app.use('/api/v1/admins/car_model',verifyToken, admin_car_model);
app.use('/api/v1/admin/menu', admin_menu)
app.use('/api/v1/admin/role',verifyRole, admin_role)
app.use('/api/v1/admins/profile',verifyRole, admin_profile)
app.use('/api/v1/admin/contract', contractAdminRoutes);

app.use('/api/v1/admins/car',verifyToken, admin_car);
app.use('/api/admin/cars', admin_car); // New route for backoffice
app.use('/api/v1/admins/hot-deals',verifyRole, admin_hot_deal);
app.use('/api/v1/rental-conditions', rentalConditionRoutes);

// Guest API routes
app.use('/api/v1/guest/cars', guest_car);
app.use('/api/v1/guest/categories', guestCategoryRoutes);
app.use('/api/v1/guest/hot-deals', guestHotDealRoutes);
app.use('/api/v1/guest/bookings', guestBookingRoutes);

// Client/User API routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/auth', googleAuthRoutes);

// Rental Condition API routes
app.use('/api/v1/rental-conditions', rentalConditionRoutes);

//test api
// app.use('/api/v1/rental-conditions/test', rentalConditionRoutes);

// Serve static files
app.use('/uploads', express.static('uploads'));
app.use('/public', express.static(path.join(__dirname, 'public')));

// package
app.use('/api/v1/package', packageRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    status: false,
    msg: err.message || 'เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง'
  });
});



