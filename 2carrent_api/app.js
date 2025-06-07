var express = require("express");
const cors = require("cors");
const morgan = require("morgan");
var bodyParser = require("body-parser");
const fileUpload = require("express-fileupload");
require('dotenv').config()

var app = express();
var port = 7200;

app.listen(port, "0.0.0.0", () =>
  console.log(`server run listening on port ${port}`)
);

// CORS configuration
app.use(cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(morgan("dev"));
app.use(fileUpload({ createParentPath: true }));

app.get("/", (req, res) =>
  res.send(`Hello Api Test Lisstenning On Port ${port}`)
);

// Admin routes
var admin_locarion = require('./routes/admins/location');
var admin_booking = require('./routes/admins/booking');
var admin_categories = require('./routes/admins/categories');
var admin_car_model = require('./routes/admins/carmodel');
var admin_car = require('./routes/admins/car');

// Client/User routes
var authRoutes = require('./routes/auth');

// Admin API routes
app.use('/api/v1/admins/location', admin_locarion);
app.use('/api/v1/admins/booking', admin_booking);
app.use('/api/v1/admins/categories', admin_categories);
app.use('/api/v1/admins/car_model', admin_car_model);
app.use('/api/v1/admins/car', admin_car);

// Client/User API routes
app.use('/api/auth', authRoutes);

// Serve static files (uploads)
app.use('/uploads', express.static('uploads'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง'
  });
});