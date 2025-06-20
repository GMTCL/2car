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

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/public/car_model", express.static(path.join(__dirname, "public")));
app.use("/public/car", express.static(path.join(__dirname, "public")));


// Configure file upload
app.use(fileUpload({
  createParentPath: true,
  limits: {
    fileSize: 5 * 1024 * 1024 // 2MB max file size
  },
  abortOnLimit: true,
  responseOnLimit: 'File size limit has been reached',
  useTempFiles: true,
  tempFileDir: '/tmp/'
}));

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

// Guest routes
var guest_car = require('./routes/guest/car.routes');
const guestCategoryRoutes = require('./routes/guest/category.routes');

// Client/User routes
var authRoutes = require('./routes/auth');
const googleAuthRoutes = require('./routes/auth/google.routes');

// Package route
const packageRoutes = require('./routes/package/package.routes.js')

// Admin API routes
app.use('/api/v1/admins/location',verifyRole, admin_locarion);
app.use('/api/v1/admins/booking',verifyRole, admin_booking);
app.use('/api/v1/admins/categories',verifyRole, admin_categories);
app.use('/api/v1/admins/car_model',verifyRole, admin_car_model);
app.use('/api/v1/admin/menu', admin_menu)
app.use('/api/v1/admin/role',verifyRole, admin_role)
app.use('/api/v1/admins/profile',verifyRole, admin_profile)

app.use('/api/v1/admins/car',verifyRole, admin_car);
app.use('/api/v1/admins/hot-deals',verifyRole, admin_hot_deal);
app.use('/api/v1/rental-conditions', rentalConditionRoutes);

// Guest API routes
app.use('/api/v1/guest/cars', guest_car);
app.use('/api/v1/guest/categories', guestCategoryRoutes);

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



