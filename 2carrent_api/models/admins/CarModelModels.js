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
            image_path: image_path.toString(),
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
            knex.knex.raw(`IF(car_models.cover_image IS NOT NULL AND car_models.cover_image != '', CONCAT('${baseUrl}', car_models.cover_image), NULL) AS cover_image`),
            knex.knex.raw(`IF(car_models.image_path IS NOT NULL AND car_models.image_path != '', 
                CASE 
                    WHEN car_models.image_path LIKE '%,%' 
                    THEN CONCAT('${baseUrl}', SUBSTRING_INDEX(car_models.image_path, ',', 1))
                    ELSE CONCAT('${baseUrl}', car_models.image_path)
                END, 
                NULL) AS image_path`),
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
            
            // Handle image_path - if it's already a URL, use it directly
            if (cleanModel.image_path && cleanModel.image_path.startsWith('http')) {
                // Already a full URL, use as is
                cleanModel.image_path = cleanModel.image_path;
            } else if (cleanModel.image_path) {
                // It's a path, add base URL
                cleanModel.image_path = `${baseUrl}${cleanModel.image_path}`;
            } else {
                cleanModel.image_path = null;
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
            knex.knex.raw(`IF(car_models.cover_image IS NOT NULL AND car_models.cover_image != '', CONCAT('${baseUrl}', car_models.cover_image), NULL) AS cover_image`),
            knex.knex.raw(`IF(car_models.image_path IS NOT NULL AND car_models.image_path != '', CONCAT('${baseUrl}', car_models.image_path), NULL) AS image_path`)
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
        result(null, CarModel);
    } catch (error) {
        result(error.message, null);
    }
};

// Update CarModel
CarModelModel.update = async (req, result) => {
    try {
        const { car_model_id } = req.params;
        const { car_model_name, price_per_day, is_active, category_id, cover_image, image_path } = req.body;
        const body = {
            car_model_name,
            price_per_day,
            category_id
        };
        body.is_active = is_active;
        if (cover_image) body.cover_image = cover_image;
        if (image_path) body.image_path = image_path;
        
        console.log('Updating car model with body:', body);
        
        const updated = await knex.knex(table)
            .where({ car_model_id, is_deleted: 0 })
            .update(body);
        if (!updated) {
            result('CarModel not found', null);
            return;
        }
        result(null, { car_model_id, ...body });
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
            knex.knex.raw(`IF(car_models.cover_image IS NOT NULL AND car_models.cover_image != '', CONCAT('${baseUrl}', car_models.cover_image), NULL) AS cover_image`),
        ];
        const car_models = await knex.knex(table)
            .select(col)
            .leftJoin('categories', 'car_models.category_id', 'categories.category_id')
            .where('car_models.is_deleted', 0)
            .where('car_models.category_id', category_id)
            .orderBy('car_models.created_at', 'desc');
        result(null, car_models);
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
            knex.knex.raw(`IF(cover_image IS NOT NULL AND cover_image != '', CONCAT('${baseUrl}', cover_image), NULL) AS cover_image`),
        ];

        const query = knex.knex(table)
            .select(col)
            .where('is_deleted', 0)
            .where('category_id', category_id)

        const car_models = await query
            .orderBy('created_at', 'desc');
        result(null, car_models);

    } catch (error) {
        console.error('Error in getByFilter:', error);
        result(error.message, null);
    }
};

module.exports = CarModelModel;