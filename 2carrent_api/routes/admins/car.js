var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/CarController");
var { verifyToken } = require("../../middleware/auth");
var { validateCreateCar, validateUpdateCar } = require("../../middleware/validators/carValidator");

router.get("/", verifyToken, controller.getAll);
router.get("/car_model/:car_model_id", verifyToken, controller.getByCarModel);
router.get("/:car_id", verifyToken, controller.getById);
router.post("/", verifyToken, validateCreateCar, controller.create);
router.patch("/:car_id", verifyToken, validateUpdateCar, controller.update);
router.delete("/:car_id", verifyToken, controller.delete);

module.exports = router;
