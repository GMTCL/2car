var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/PackageController");
// var { verifyToken } = require("../../middleware/auth");

router
    .post("/create", controller.create)
    .get("/", controller.getPackage)
    .get("/:id", controller.getDetail)
    .patch('/:id', controller.patchUpdate)
    .delete('/:id', controller.deletedPackage)

module.exports = router;
