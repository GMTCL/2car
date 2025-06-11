var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/RoleController.js");
// var { verifyToken } = require("../../middleware/auth");

router
    .get("/", controller.getRole)

module.exports = router;
