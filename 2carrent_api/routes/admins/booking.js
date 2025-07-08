var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/BookingContoller");
var { verifyToken } = require("../../middleware/auth");

router.get("/", verifyToken, controller.getAll);
router.get("/stats", verifyToken, controller.getBookingStats);
router.get("/:booking_id", verifyToken, controller.getById);
router.get("/car/:car_id", verifyToken, controller.getByCarId);
router.post("/", verifyToken, controller.create);
router.post("/check-availability", verifyToken, controller.checkCarAvailability);
router.patch("/:booking_id/status", verifyToken, controller.updateStatus);
// router.delete("/:booking_id", controller.delete);
module.exports = router;
