var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/CategoryController");
var { verifyToken } = require("../../middleware/auth");

router.get("/", controller.getAll);
router.get("/:category_id", controller.getById);
router.post("/", controller.create);
router.patch("/:category_id", controller.update);
router.delete("/:category_id", controller.delete);

module.exports = router;
