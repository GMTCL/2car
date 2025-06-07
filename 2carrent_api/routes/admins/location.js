var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/LocationController");
var { verifyToken } = require("../../middleware/auth");

router.get("/", controller.getLocation);

module.exports = router;
