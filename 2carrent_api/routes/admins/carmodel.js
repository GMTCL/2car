var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/CarModelController");
var { verifyToken } = require("../../middleware/auth");

// Apply authentication middleware to all routes
router.use(verifyToken);

router.get("/", controller.getAll);
router.get("/category/:category_id", controller.getByCategory); // Add this new route
router.post("/filter", controller.getByFilter);

// router.get("/:car_model_id", controller.getById);
router.get("/:car_model_id", controller.getById);
router.post("/", controller.create);
router.patch("/:car_model_id", controller.update);
router.put("/:car_model_id", controller.update);
router.delete("/:car_model_id", controller.delete);

module.exports = router;
