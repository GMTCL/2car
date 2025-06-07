const CategoryModel = function () { };
const knex = require("../../config/knex.config");
const table = "categories"
const baseUrl = process.env.BASE_IMG;

// Create new category
CategoryModel.create = async (req, result) => {
    try {
        const { category_name, image_path, is_active = 1 } = req.body;
        const body = {
            category_name,
            image_path,
            is_active,
            is_deleted: 0
        };
        const [category_id] = await knex.knex(table).insert(body);
        result(null, { category_id, ...body });
    } catch (error) {
        result(error.message, null);
    }
};

// Get all categories
CategoryModel.getAll = async (req, result) => {
    try {
        let col = [
            "categories.*",
            knex.knex.raw(`IF(image_path IS NOT NULL AND image_path != '', CONCAT('${baseUrl}', image_path), NULL) AS image_path`),
        ];
        const categories = await knex.knex(table)
            .select(col)
            .where('is_deleted', 0)
            .orderBy('created_at', 'desc');
        result(null, categories);
    } catch (error) {
        result(error.message, null);
    }
};

// Get category by ID
CategoryModel.getById = async (req, result) => {
    try {
        const { category_id } = req.params;
        let col = [
            "categories.*",
            knex.knex.raw(`IF(image_path IS NOT NULL AND image_path != '', CONCAT('${baseUrl}', image_path), NULL) AS image_path`),
        ];
        const category = await knex.knex(table)
            .select(col)
            .where({ category_id, is_deleted: 0 })
            .first();
        if (!category) {
            result('Category not found', null);
            return;
        }
        result(null, category);
    } catch (error) {
        result(error.message, null);
    }
};

// Update category
CategoryModel.update = async (req, result) => {
    try {
        const { category_id } = req.params;
        const { category_name, image_path, is_active } = req.body;
        const body = {
            category_name,
            is_active
        };
        if (image_path) body.image_path = image_path;
        
        const updated = await knex.knex(table)
            .where({ category_id, is_deleted: 0 })
            .update(body);
        if (!updated) {
            result('Category not found', null);
            return;
        }
        result(null, { category_id, ...body });
    } catch (error) {
        result(error.message, null);
    }
};

// Soft delete category
CategoryModel.delete = async (req, result) => {
    try {
        const { category_id } = req.params;
        const [deleted] = await knex.knex(table)
            .where({ category_id, is_deleted: 0 })
            .update({ 
                is_deleted: 1,
                is_active: 0 
            });
            
        if (!deleted) {
            result('Category not found or already deleted', null);
            return;
        }
        result(null, { message: 'Category deleted successfully' });
    } catch (error) {
        result(error.message, null);
    }
};

module.exports = CategoryModel;