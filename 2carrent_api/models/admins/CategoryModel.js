const CategoryModel = function () { };
const knex = require("../../config/knex.config");
const table = "categories"
const baseUrl = process.env.BASE_IMG || 'http://localhost:7200';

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
        
        console.log('Model update - Input:', { category_id, category_name, image_path, is_active });
        
        const body = {
            category_name,
            is_active
        };
        if (image_path) body.image_path = image_path;
        
        console.log('Model update - Body to update:', body);
        
        const updated = await knex.knex(table)
            .where({ category_id, is_deleted: 0 })
            .update(body);
            
        console.log('Model update - Rows affected:', updated);
        
        if (!updated) {
            result('Category not found', null);
            return;
        }
        result(null, { category_id, ...body });
    } catch (error) {
        console.error('Model update - Database error:', error);
        result(error.message, null);
    }
};

// Soft delete category
CategoryModel.delete = async (req, result) => {
    try {
        const { category_id } = req.params;
        
        console.log('Model delete - Input:', { category_id });
        
        const deleted = await knex.knex(table)
            .where({ category_id, is_deleted: 0 })
            .update({ 
                is_deleted: 1,
                is_active: 0 
            });
            
        console.log('Model delete - Rows affected:', deleted);
            
        if (!deleted) {
            result('Category not found or already deleted', null);
            return;
        }
        result(null, { message: 'Category deleted successfully' });
    } catch (error) {
        console.error('Model delete - Database error:', error);
        result(error.message, null);
    }
};

module.exports = CategoryModel;