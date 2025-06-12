var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/PermissionController.js");
// var { verifyToken } = require("../../middleware/auth");

router
    .get("/", controller.getPermission)

module.exports = router;
