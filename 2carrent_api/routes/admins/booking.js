var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/BookingContoller");
var { verifyToken } = require("../../middleware/auth");

router.get("/", controller.getAll);
router.get("/stats", controller.getBookingStats);
router.get("/:booking_id", controller.getById);
router.get("/car/:car_id", controller.getByCarId);
router.post("/", controller.create);
router.post("/check-availability", controller.checkCarAvailability);
router.patch("/:booking_id/status", controller.updateStatus);
// router.delete("/:booking_id", controller.delete);
module.exports = router;
