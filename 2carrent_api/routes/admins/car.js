var express = require("express");
var router = express.Router();
var controller = require("../../controllers/admins/CarController");
var { verifyToken } = require("../../middleware/auth");

router.get("/", controller.getAll);
router.get("/car_model/:car_model_id", controller.getByCarModel);
router.get("/:car_id", controller.getById);
router.post("/", controller.create);
router.patch("/:car_id", controller.update);
router.delete("/:car_id", controller.delete);

module.exports = router;
