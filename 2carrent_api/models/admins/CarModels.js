const CarModel = function () {};
const knex = require("../../config/knex.config");
const table = "cars";
const baseUrl = process.env.BASE_IMG || 'http://localhost:7200';

// Create new Car
CarModel.create = async (req, result) => {
  try {
    const {
      car_model_id,
      license_plate,
      vin,
      image_path,
      is_active,
    } = req.body;
    const body = {
      car_model_id,
      license_plate,
      vin,
      image_path,
      is_active: is_active || 0,
      is_deleted: 0,
      updated_by: req.user?.id || 0,
    };
    const [car_id] = await knex.knex(table).insert(body);
    result(null, { car_id, ...body });
  } catch (error) {
    result(error.message, null);
  }
};

// Get all car_models with pagination
CarModel.getAll = async (req, result) => {
  try {
    const { page = 1, limit = 10, search, car_model_id, is_active } = req.query;

    const offset = (page - 1) * limit;

    let col = [
      "cars.*",
      "car_models.car_model_name",
      "car_models.price_per_day",
      knex.knex.raw("COUNT(*) OVER() as total_records"),
    ];

    let query = knex
      .knex('cars')
      .select(col)
      .leftJoin("car_models", "cars.car_model_id", "car_models.car_model_id")
      .where("cars.is_deleted", 0);

    // Apply filters
    if (car_model_id) {
      query = query.where("cars.car_model_id", car_model_id);
    }

    if (is_active !== undefined) {
      query = query.where("cars.is_active", is_active);
    }

    // Add search condition
    if (search) {
      query = query.where(function () {
        this.where("cars.license_plate", "LIKE", `%${search}%`)
          .orWhere("car_models.car_model_name", "LIKE", `%${search}%`)
          .orWhere("cars.vin", "LIKE", `%${search}%`);
      });
    }

    // Get paginated results
    const cars = await query
      .orderBy("cars.created_at", "desc")
      .limit(parseInt(limit))
      .offset(offset);

    // Calculate totals from first result
    const totalRecords = cars.length > 0 ? cars[0].total_records : 0;

    // Clean up results
    const cleanCars = cars.map((car) => {
      const { total_records, ...cleanCar } = car;
      
      // Parse image_path if it exists and add base URL
      let imagePaths = [];
      if (car.image_path) {
        try {
          const parsedPaths = JSON.parse(car.image_path);
          imagePaths = Array.isArray(parsedPaths) 
            ? parsedPaths.map(path => baseUrl + path)
            : [baseUrl + parsedPaths];
        } catch (e) {
          // If not JSON, treat as single image
          imagePaths = [baseUrl + car.image_path];
        }
      }
      // Always return an array, even if empty
      
      return {
        ...cleanCar,
        image_path: imagePaths,
      };
    });

    result(null, {
      data: cleanCars,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: parseInt(totalRecords),
        total_pages: Math.ceil(totalRecords / limit),
      },
      filters: {
        car_model_id,
        is_active,
      },
    });
  } catch (error) {
    console.error('Error in getAll:', error);
    result(error.message, null);
  }
};

// Get Car by ID
CarModel.getById = async (req, result) => {
  try {
    const { car_id } = req.params;
    let col = [
      "cars.*",
      "car_models.car_model_name",
      "car_models.price_per_day",
    ];
    const Car = await knex
      .knex("cars")
      .select(col)
      .leftJoin("car_models", "cars.car_model_id", "car_models.car_model_id")
      .where({ "cars.car_id": car_id, "cars.is_deleted": 0 })
      .first();
    if (!Car) {
      console.log(Car);
      result("Car not found", null);
      return;
    }
    console.log(Car);

    // Parse image_path if it exists and add base URL
    if (Car.image_path) {
      try {
        const parsedPaths = JSON.parse(Car.image_path);
        Car.image_path = Array.isArray(parsedPaths) 
          ? parsedPaths.map(path => baseUrl + path)
          : [baseUrl + parsedPaths];
      } catch (e) {
        Car.image_path = [baseUrl + Car.image_path]; // If not JSON, treat as single image
      }
    } else {
      Car.image_path = []; // Always return an array, even if empty
    }
    
    result(null, Car);
  } catch (error) {
    result(error.message, null);
  }
};

// Update Car
CarModel.update = async (req, result) => {
  try {
    const { car_id } = req.params;
    const { car_model_id, license_plate, vin, image_path, is_active } =
      req.body;
    const body = {
      car_model_id,
      license_plate,
      vin,
      is_active,
      updated_by: req.user?.id || 0,
    };
    if (image_path) body.image_path = image_path;
    const updated = await knex
      .knex(table)
      .where({ car_id, is_deleted: 0 })
      .update(body);
    if (!updated) {
      result("Car not found", null);
      return;
    }
    result(null, { car_id, ...body });
  } catch (error) {
    result(error.message, null);
  }
};

// Soft delete Car
CarModel.delete = async (req, result) => {
  try {
    const { car_id } = req.params;
    const deleted = await knex
      .knex(table)
      .where({ car_id, is_deleted: 0 })
      .update({
        is_deleted: 1,
        updated_by: req.user?.id || 0,
      });
    if (!deleted) {
      result("Car not found", null);
      return;
    }
    result(null, { message: "Car deleted successfully" });
  } catch (error) {
    result(error.message, null);
  }
};

CarModel.getByCarModel = async (req, result) => {
  try {
    const { car_model_id } = req.params;
    let col = [
      "cars.*",
      "car_models.car_model_name",
      "car_models.price_per_day",
    ];
    const car_data = await knex
      .knex(table)
      .select(col)
      .leftJoin("car_models", "cars.car_model_id", "car_models.car_model_id")
      .where("cars.is_deleted", 0)
      .where("cars.is_active", 0)
      .where("cars.car_model_id", car_model_id);
    
    // Process image_path for each car
    const processedCars = car_data.map(car => {
      if (car.image_path) {
        try {
          const parsedPaths = JSON.parse(car.image_path);
          car.image_path = Array.isArray(parsedPaths) 
            ? parsedPaths.map(path => baseUrl + path)
            : [baseUrl + parsedPaths];
        } catch (e) {
          car.image_path = [baseUrl + car.image_path]; // If not JSON, treat as single image
        }
      } else {
        car.image_path = []; // Always return an array, even if empty
      }
      return car;
    });
    
    result(null, processedCars);
  } catch (error) {
    result(error.message, null);
  }
};

module.exports = CarModel;
