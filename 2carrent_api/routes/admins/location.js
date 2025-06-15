var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/LocationController");
var { verifyToken } = require("../../middleware/auth");

// Get all locations
router.get("/", controller.getLocation);

// Get location by ID
router.get("/:id", controller.getLocationById);

// Create new location
router.post("/", controller.createLocation);

// Update location
router.put("/:id", controller.updateLocation);

// Delete location
router.delete("/:id", controller.deleteLocation);

module.exports = router;
