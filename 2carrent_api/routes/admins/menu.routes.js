var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/MenuController.js");
var { verifyToken } = require("../../middleware/auth");

router
    .get("/", verifyToken, controller.getMenu)
    .get("/:id", controller.getMenuWithRolePermissions)
    .post("/add-location", controller.addLocationMenu);

module.exports = router;
