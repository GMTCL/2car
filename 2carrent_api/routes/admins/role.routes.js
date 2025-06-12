var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/RoleController.js");
// var { verifyToken } = require("../../middleware/auth");

router
    .get("/", controller.getRole)
    .get(":/", controller.getById)
    .post("/", controller.create)
    .patch("/:id", controller.update)
    .post("/:id", controller.setPermission)
    .delete("/:id", controller.delete);

module.exports = router;
