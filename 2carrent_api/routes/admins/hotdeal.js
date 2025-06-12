var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/HotDealController");
// var { verifyToken } = require("../../middleware/auth");

// Apply verifyToken middleware to all routes
// router.use(verifyToken);

// Hot deal routes
router.get("/", controller.getAll);
router.get("/:hot_deal_id", controller.getById);
router.post("/", controller.create);
router.patch("/:hot_deal_id", controller.update);
router.delete("/:hot_deal_id", controller.delete);

module.exports = router; 