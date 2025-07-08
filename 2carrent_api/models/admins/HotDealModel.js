const knex = require("../../config/knex.config");
const table = "hot_deals";
const table_cars = "hot_deal_cars";

const HotDealModel = {};

// Create new hot deal
HotDealModel.create = async (req, result) => {
    const trx = await knex.knex.transaction();
    try {
        const {
            discount_percentage,
            start_date,
            end_date,
            is_active = true,
            car_models = []  // array of car_model_ids
        } = req.body;

        // Validate inputs
        if (!discount_percentage || !start_date || !end_date || car_models.length === 0) {
            throw new Error('Missing required fields');
        }

        // Validate discount percentage
        if (discount_percentage < 0 || discount_percentage > 100) {
            throw new Error('Discount percentage must be between 0 and 100');
        }

        // Validate dates
        const start = new Date(start_date);
        const end = new Date(end_date);
        if (start >= end) {
            throw new Error('End date must be after start date');
        }

        // Create hot deal
        const [hot_deal_id] = await trx(table).insert({
            discount_percentage,
            start_date,
            end_date,
            is_active,
            created_at: new Date(),
            updated_at: new Date(),
            is_deleted: false
        });

        // Insert car models
        const carModelInserts = car_models.map(car_model_id => ({
            hot_deal_id,
            car_model_id,
            created_at: new Date(),
            updated_at: new Date(),
            is_deleted: false
        }));

        await trx(table_cars).insert(carModelInserts);

        // Get created hot deal with car models
        const hot_deal = await trx(table)
            .where('hot_deal_id', hot_deal_id)
            .first();

        const car_models_data = await trx(table_cars)
            .select([
                'car_models.*',
                knex.knex.raw(`IF(car_models.cover_image IS NOT NULL AND car_models.cover_image != '', CONCAT('${process.env.BASE_URL || ''}', car_models.cover_image), NULL) AS cover_image`)
            ])
            .join('car_models', 'hot_deal_cars.car_model_id', 'car_models.car_model_id')
            .where('hot_deal_cars.hot_deal_id', hot_deal_id)
            .where('hot_deal_cars.is_deleted', 0);

        await trx.commit();
        result(null, { ...hot_deal, car_models: car_models_data });
    } catch (error) {
        await trx.rollback();
        result(error.message, null);
    }
};

// Get all hot deals
HotDealModel.getAll = async (req, result) => {
    try {
        const { page = 1, limit = 10, search, is_active } = req.query;
        const offset = (page - 1) * limit;

        let query = knex.knex(table)
            .select([
                'hot_deals.*',
                knex.knex.raw('COUNT(*) OVER() as total_records')
            ])
            .where('hot_deals.is_deleted', 0);

        if (is_active !== undefined) {
            query = query.where('hot_deals.is_active', is_active);
        }

        // Filter by current date to show only active deals
        const now = new Date();
        query = query.where('hot_deals.start_date', '<=', now)
                     .where('hot_deals.end_date', '>=', now);

        const hot_deals = await query
            .orderBy('hot_deals.created_at', 'desc')
            .limit(parseInt(limit))
            .offset(offset);

        // Get car models for each hot deal
        const hot_deals_with_cars = await Promise.all(hot_deals.map(async (deal) => {
            const car_models = await knex.knex(table_cars)
                .select([
                    'car_models.*',
                    knex.knex.raw(`IF(car_models.cover_image IS NOT NULL AND car_models.cover_image != '', CONCAT('${process.env.BASE_URL || ''}', car_models.cover_image), NULL) AS cover_image`)
                ])
                .join('car_models', 'hot_deal_cars.car_model_id', 'car_models.car_model_id')
                .where('hot_deal_cars.hot_deal_id', deal.hot_deal_id)
                .where('hot_deal_cars.is_deleted', 0);

            const { total_records, ...cleanDeal } = deal;
            return { ...cleanDeal, car_models };
        }));

        const totalRecords = hot_deals.length > 0 ? hot_deals[0].total_records : 0;

        result(null, {
            data: hot_deals_with_cars,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: parseInt(totalRecords),
                total_pages: Math.ceil(totalRecords / limit)
            }
        });
    } catch (error) {
        result(error.message, null);
    }
};

// Get hot deal by ID
HotDealModel.getById = async (req, result) => {
    try {
        const { hot_deal_id } = req.params;

        const hot_deal = await knex.knex(table)
            .where({ hot_deal_id, is_deleted: 0 })
            .first();

        if (!hot_deal) {
            result('Hot deal not found', null);
            return;
        }

        const car_models = await knex.knex(table_cars)
            .select([
                'car_models.*',
                knex.knex.raw(`IF(car_models.cover_image IS NOT NULL AND car_models.cover_image != '', CONCAT('${process.env.BASE_URL || ''}', car_models.cover_image), NULL) AS cover_image`)
            ])
            .join('car_models', 'hot_deal_cars.car_model_id', 'car_models.car_model_id')
            .where('hot_deal_cars.hot_deal_id', hot_deal_id)
            .where('hot_deal_cars.is_deleted', 0);

        result(null, { ...hot_deal, car_models });
    } catch (error) {
        result(error.message, null);
    }
};

// Update hot deal
HotDealModel.update = async (req, result) => {
    const trx = await knex.knex.transaction();
    try {
        const { hot_deal_id } = req.params;
        const {
            discount_percentage,
            start_date,
            end_date,
            is_active,
            car_models
        } = req.body;

        // Update hot deal
        const updateData = {};
        if (discount_percentage !== undefined) {
            if (discount_percentage < 0 || discount_percentage > 100) {
                throw new Error('Discount percentage must be between 0 and 100');
            }
            updateData.discount_percentage = discount_percentage;
        }
        if (start_date) updateData.start_date = start_date;
        if (end_date) updateData.end_date = end_date;
        if (is_active !== undefined) updateData.is_active = is_active;
        updateData.updated_at = new Date();

        if (Object.keys(updateData).length > 0) {
            const updated = await trx(table)
                .where({ hot_deal_id, is_deleted: 0 })
                .update(updateData);

            if (!updated) {
                throw new Error('Hot deal not found');
            }
        }

        // Update car models if provided
        if (car_models && Array.isArray(car_models)) {
            // Soft delete all existing car models
            await trx(table_cars)
                .where({ hot_deal_id, is_deleted: 0 })
                .update({ is_deleted: 1, updated_at: new Date() });

            // Insert new car models
            const carModelInserts = car_models.map(car_model_id => ({
                hot_deal_id,
                car_model_id,
                created_at: new Date(),
                updated_at: new Date(),
                is_deleted: 0
            }));

            await trx(table_cars).insert(carModelInserts);
        }

        // Get updated hot deal with car models
        const hot_deal = await trx(table)
            .where('hot_deal_id', hot_deal_id)
            .first();

        const car_models_data = await trx(table_cars)
            .select([
                'car_models.*',
                knex.knex.raw(`IF(car_models.cover_image IS NOT NULL AND car_models.cover_image != '', CONCAT('${process.env.BASE_URL || ''}', car_models.cover_image), NULL) AS cover_image`)
            ])
            .join('car_models', 'hot_deal_cars.car_model_id', 'car_models.car_model_id')
            .where('hot_deal_cars.hot_deal_id', hot_deal_id)
            .where('hot_deal_cars.is_deleted', 0);

        await trx.commit();
        result(null, { ...hot_deal, car_models: car_models_data });
    } catch (error) {
        await trx.rollback();
        result(error.message, null);
    }
};

// Delete hot deal (soft delete)
HotDealModel.delete = async (req, result) => {
    const trx = await knex.knex.transaction();
    try {
        const { hot_deal_id } = req.params;

        // Soft delete hot deal
        const deleted = await trx(table)
            .where({ hot_deal_id, is_deleted: 0 })
            .update({ is_deleted: 1, updated_at: new Date() });

        if (!deleted) {
            throw new Error('Hot deal not found');
        }

        // Soft delete all related car models
        await trx(table_cars)
            .where({ hot_deal_id, is_deleted: 0 })
            .update({ is_deleted: 1, updated_at: new Date() });

        await trx.commit();
        result(null, { message: 'Hot deal deleted successfully' });
    } catch (error) {
        await trx.rollback();
        result(error.message, null);
    }
};

module.exports = HotDealModel; 