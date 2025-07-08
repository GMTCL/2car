var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/AuthController");
var { verifyToken } = require("../../middleware/auth");

router.get("/", verifyToken, controller.checkToken);
router.post("/login", controller.login);
router.post("/logout", verifyToken, controller.logout);

module.exports = router;
