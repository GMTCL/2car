var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/PackageController");
var { verifyToken } = require("../../middleware/auth");

router
    .post("/create", controller.create)
    .get("/", controller.getPackage);

module.exports = router;
