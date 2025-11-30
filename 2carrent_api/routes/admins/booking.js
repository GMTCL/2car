var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/BookingContoller");
var { verifyToken } = require("../../middleware/auth");

// Specific routes first (before :booking_id)
router.get("/stats", verifyToken, controller.getBookingStats);
router.get("/pending/list", verifyToken, controller.getPendingBookings);

// General routes
router.get("/", verifyToken, controller.getAll);
router.post("/", verifyToken, controller.create);
router.post("/check-availability", verifyToken, controller.checkCarAvailability);

// Routes with parameters
router.get("/car/:car_id", verifyToken, controller.getByCarId);
router.get("/:booking_id", verifyToken, controller.getById);
router.patch("/:booking_id/status", verifyToken, controller.updateStatus);
router.post("/:booking_id/approve", verifyToken, controller.approveBooking);
router.post("/:booking_id/reject", verifyToken, controller.rejectBooking);
router.post("/:booking_id/complete", verifyToken, controller.completeBooking);
router.post("/:booking_id/cancel", verifyToken, controller.cancelBooking);

// router.delete("/:booking_id", controller.delete);
module.exports = router;
