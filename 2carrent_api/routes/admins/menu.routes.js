var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/MenuController.js");
// var { verifyToken } = require("../../middleware/auth");

router
    .get("/", controller.getMenu)

module.exports = router;
