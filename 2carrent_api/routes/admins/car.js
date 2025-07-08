var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/CarController");
var { verifyToken } = require("../../middleware/auth");
var { validateCreateCar, validateUpdateCar } = require("../../middleware/validators/carValidator");

// Apply authentication middleware to all routes
router.use(verifyToken);

router.get("/", controller.getAll);
router.get("/car_model/:car_model_id", controller.getByCarModel);
router.get("/:car_id", controller.getById);
router.post("/", validateCreateCar, controller.create);
router.patch("/:car_id", validateUpdateCar, controller.update);
router.delete("/:car_id", controller.delete);

module.exports = router;
