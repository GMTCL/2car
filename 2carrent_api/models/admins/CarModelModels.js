const CarModelModel = function () { };
const knex = require("../../config/knex.config");
const table = "car_models"
const baseUrl = process.env.BASE_IMG || 'http://localhost:7200';

// Create new CarModel
CarModelModel.create = async (req, result) => {
    try {

        const { car_model_name, image_path, price_per_day, cover_image, category_id } = req.body;

        const body = {
            car_model_name,
            cover_image, // รูปปก
            image_path: image_path,
            price_per_day,
            category_id
        };

        console.log("🚀 Insert body:", body);


        const [car_model_id] = await knex.knex(table).insert(body);
        console.log('CarModelModel.create - inserted car_model_id:', car_model_id);
        result(null, { car_model_id, ...body });
    } catch (error) {

        console.error("❌ Insert error:", error);
        result(error.message, null);
    }
};
// Get all car_models with pagination
CarModelModel.getAll = async (req, result) => {
    try {
        const { page, limit, search, all, category_id, is_active, priceRange } = req.query;

        let col = [
            "car_models.*",
            "categories.category_name",
            knex.knex.raw("COUNT(*) OVER() as total_records")
        ];

        let query = knex.knex(table)
            .select(col)
            .leftJoin('categories', 'car_models.category_id', 'categories.category_id')
            .where('car_models.is_deleted', 0);

        // Add search condition if search parameter exists
        if (search) {
            query = query.where(function () {
                this.where('car_model_name', 'LIKE', `%${search}%`)
                    .orWhere('categories.category_name', 'LIKE', `%${search}%`);
            });
        }

        // Add category filter
        if (category_id) {
            query = query.where('car_models.category_id', category_id);
        }

        // Add active status filter
        if (is_active !== undefined) {
            query = query.where('car_models.is_active', is_active);
        }

        // Add price range filter
        if (priceRange && Array.isArray(priceRange) && priceRange.length === 2) {
            const [minPrice, maxPrice] = priceRange;
            if (minPrice !== undefined && maxPrice !== undefined) {
                query = query.whereBetween('car_models.price_per_day', [minPrice, maxPrice]);
            }
        }

        // If all=true, return all records without pagination
        if (all === 'true') {
            const car_models = await query.orderBy('car_models.created_at', 'desc');

            // Clean up results by removing window function columns
            const cleanModels = car_models.map(model => {
                const { total_records, ...cleanModel } = model;
                
                // Handle cover_image - add baseUrl
                if (cleanModel.cover_image) {
                    cleanModel.cover_image = `${baseUrl}${cleanModel.cover_image}`;
                }
                
                // Handle image_path - parse JSON and add baseUrl to each path
                if (cleanModel.image_path) {
                    try {
                        const imagePaths = JSON.parse(cleanModel.image_path);
                        if (Array.isArray(imagePaths)) {
                            cleanModel.image_path = imagePaths.map(path => `${baseUrl}${path}`);
                        } else {
                            cleanModel.image_path = [`${baseUrl}${imagePaths}`];
                        }
                    } catch (e) {
                        // If not JSON, treat as single path
                        cleanModel.image_path = [`${baseUrl}${cleanModel.image_path}`];
                    }
                } else {
                    cleanModel.image_path = [];
                }
                
                return cleanModel;
            });

            return result(null, {
                data: cleanModels,
                total: cleanModels.length
            });
        }

        // Otherwise, handle pagination
        const offset = (parseInt(page || 1) - 1) * parseInt(limit || 10);

        // Get paginated results
        const car_models = await query
            .orderBy('car_models.created_at', 'desc')
            .limit(parseInt(limit || 10))
            .offset(offset);

        // Calculate totals from first result
        const totalRecords = car_models.length > 0 ? car_models[0].total_records : 0;

        // Clean up results by removing window function columns
        const cleanModels = car_models.map(model => {
            const { total_records, ...cleanModel } = model;
            
            // Handle cover_image - add baseUrl
            if (cleanModel.cover_image) {
                cleanModel.cover_image = `${baseUrl}${cleanModel.cover_image}`;
            }
            
            // Handle image_path - parse JSON and add baseUrl to each path
            if (cleanModel.image_path) {
                try {
                    const imagePaths = JSON.parse(cleanModel.image_path);
                    if (Array.isArray(imagePaths)) {
                        cleanModel.image_path = imagePaths.map(path => `${baseUrl}${path}`);
                    } else {
                        cleanModel.image_path = [`${baseUrl}${imagePaths}`];
                    }
                } catch (e) {
                    // If not JSON, treat as single path
                    cleanModel.image_path = [`${baseUrl}${cleanModel.image_path}`];
                }
            } else {
                cleanModel.image_path = [];
            }
            
            return cleanModel;
        });

        result(null, {
            data: cleanModels,
            pagination: {
                page: parseInt(page || 1),
                limit: parseInt(limit || 10),
                total: parseInt(totalRecords),
                total_pages: Math.ceil(totalRecords / parseInt(limit || 10))
            }
        });
    } catch (error) {
        console.error('Error in getAll:', error);
        result(error.message, null);
    }
};

// Get CarModel by ID
CarModelModel.getById = async (req, result) => {
    try {
        const { car_model_id } = req.params;
        let col = [
            "car_models.*",
            "categories.category_name",
        ];
        const CarModel = await knex.knex(table)
            .select(col)
            .leftJoin('categories', 'car_models.category_id', 'categories.category_id')
            .where({ 'car_models.car_model_id': car_model_id, 'car_models.is_deleted': 0 })
            .first();
        if (!CarModel) {
            result('CarModel not found', null);
            return;
        }
        
        // Handle cover_image - add baseUrl
        if (CarModel.cover_image) {
            CarModel.cover_image = `${baseUrl}${CarModel.cover_image}`;
        }
        
        // Handle image_path - parse JSON and add baseUrl to each path
        if (CarModel.image_path) {
            try {
                const imagePaths = JSON.parse(CarModel.image_path);
                if (Array.isArray(imagePaths)) {
                    CarModel.image_path = imagePaths.map(path => `${baseUrl}${path}`);
                } else {
                    CarModel.image_path = [`${baseUrl}${imagePaths}`];
                }
            } catch (e) {
                // If not JSON, treat as single path
                CarModel.image_path = [`${baseUrl}${CarModel.image_path}`];
            }
        } else {
            CarModel.image_path = [];
        }
        
        result(null, CarModel);
    } catch (error) {
        result(error.message, null);
    }
};

// Update CarModel
CarModelModel.update = async (req, result) => {
    try {
        console.log('=== MODEL UPDATE METHOD ===');
        console.log('Request params:', req.params);
        console.log('Request body:', req.body);
        
        const { car_model_id } = req.params;
        const { car_model_name, price_per_day, is_active, category_id, cover_image, image_path } = req.body;
        
        console.log('Extracted values:', {
            car_model_id,
            car_model_name,
            price_per_day,
            is_active,
            category_id,
            cover_image,
            image_path
        });
        
        const body = {
            car_model_name,
            price_per_day,
            category_id
        };
        body.is_active = is_active;
        if (cover_image) body.cover_image = cover_image;
        if (image_path) body.image_path = image_path;
        
        console.log('Final update body:', body);
        console.log('Cover image in body:', body.cover_image);
        console.log('Image path in body:', body.image_path);
        
        // Log the SQL query that will be executed
        const query = knex.knex(table)
            .where({ car_model_id, is_deleted: 0 })
            .update(body);
        console.log('SQL Query:', query.toString());
        
        const updated = await query;
        console.log('Database update result:', updated);
        
        if (!updated) {
            console.log('CarModel not found for update');
            result('CarModel not found', null);
            return;
        }
        
        console.log('Database update successful, fetching updated data...');
        
        // Get the updated data with proper image URLs
        const updatedData = await knex.knex(table)
            .select([
                "car_models.*",
                "categories.category_name",
            ])
            .leftJoin('categories', 'car_models.category_id', 'categories.category_id')
            .where({ 'car_models.car_model_id': car_model_id, 'car_models.is_deleted': 0 })
            .first();
        
        console.log('Raw updated data from database:', updatedData);
        
        if (updatedData) {
            // Handle cover_image - add baseUrl
            if (updatedData.cover_image) {
                updatedData.cover_image = `${baseUrl}${updatedData.cover_image}`;
                console.log('Processed cover_image:', updatedData.cover_image);
            }
            
            // Handle image_path - parse JSON and add baseUrl to each path
            if (updatedData.image_path) {
                try {
                    const imagePaths = JSON.parse(updatedData.image_path);
                    if (Array.isArray(imagePaths)) {
                        updatedData.image_path = imagePaths.map(path => `${baseUrl}${path}`);
                    } else {
                        updatedData.image_path = [`${baseUrl}${imagePaths}`];
                    }
                    console.log('Processed image_path:', updatedData.image_path);
                } catch (e) {
                    // If not JSON, treat as single path
                    updatedData.image_path = [`${baseUrl}${updatedData.image_path}`];
                    console.log('Processed image_path (single):', updatedData.image_path);
                }
            } else {
                updatedData.image_path = [];
                console.log('No image_path found, setting to empty array');
            }
            
            console.log('Final processed data:', updatedData);
            result(null, updatedData);
        } else {
            console.log('No updated data found, returning basic info');
            result(null, { car_model_id, ...body });
        }
    } catch (error) {
        console.error('Update error:', error);
        result(error.message, null);
    }
};

// Soft delete CarModel
CarModelModel.delete = async (req, result) => {
    try {
        const { car_model_id } = req.params;
        const deleted = await knex.knex(table)
            .where({ car_model_id, is_deleted: 0 })
            .update({ is_deleted: 1 });
        if (!deleted) {
            result('CarModel not found', null);
            return;
        }
        result(null, { message: 'CarModel deleted successfully' });
    } catch (error) {
        result(error.message, null);
    }
};

CarModelModel.getByCategory = async (req, result) => {
    try {
        const { category_id } = req.params;
        let col = [
            "car_models.*",
            "categories.category_name",
        ];
        const car_models = await knex.knex(table)
            .select(col)
            .leftJoin('categories', 'car_models.category_id', 'categories.category_id')
            .where('car_models.is_deleted', 0)
            .where('car_models.category_id', category_id)
            .orderBy('car_models.created_at', 'desc');
            
        // Process image paths for each car model
        const processedModels = car_models.map(model => {
            // Handle cover_image - add baseUrl
            if (model.cover_image) {
                model.cover_image = `${baseUrl}${model.cover_image}`;
            }
            
            // Handle image_path - parse JSON and add baseUrl to each path
            if (model.image_path) {
                try {
                    const imagePaths = JSON.parse(model.image_path);
                    if (Array.isArray(imagePaths)) {
                        model.image_path = imagePaths.map(path => `${baseUrl}${path}`);
                    } else {
                        model.image_path = [`${baseUrl}${imagePaths}`];
                    }
                } catch (e) {
                    // If not JSON, treat as single path
                    model.image_path = [`${baseUrl}${model.image_path}`];
                }
            } else {
                model.image_path = [];
            }
            
            return model;
        });
        
        result(null, processedModels);
    } catch (error) {
        console.error('Error in getByCategory:', error);
        result(error.message, null);
    }
};

CarModelModel.getByFilter = async (req, result) => {
    try {
        const {
            category_id,
            rental_start_date,
            rental_end_date,
            pickup_time,
            return_time
        } = req.body;

        // Validate inputs
        if (!category_id || !rental_start_date || !rental_end_date || !pickup_time || !return_time) {
            throw new Error('Category ID, dates, and times are required');
        }

        let col = [
            "car_models.*",
        ];

        const query = knex.knex(table)
            .select(col)
            .where('is_deleted', 0)
            .where('category_id', category_id)

        const car_models = await query
            .orderBy('created_at', 'desc');
            
        // Process image paths for each car model
        const processedModels = car_models.map(model => {
            // Handle cover_image - add baseUrl
            if (model.cover_image) {
                model.cover_image = `${baseUrl}${model.cover_image}`;
            }
            
            // Handle image_path - parse JSON and add baseUrl to each path
            if (model.image_path) {
                try {
                    const imagePaths = JSON.parse(model.image_path);
                    if (Array.isArray(imagePaths)) {
                        model.image_path = imagePaths.map(path => `${baseUrl}${path}`);
                    } else {
                        model.image_path = [`${baseUrl}${model.image_path}`];
                    }
                } catch (e) {
                    // If not JSON, treat as single path
                    model.image_path = [`${baseUrl}${model.image_path}`];
                }
            } else {
                model.image_path = [];
            }
            
            return model;
        });
        
        result(null, processedModels);

    } catch (error) {
        console.error('Error in getByFilter:', error);
        result(error.message, null);
    }
};

module.exports = CarModelModel;