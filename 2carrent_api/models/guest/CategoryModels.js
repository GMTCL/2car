const db = require('../../config/db.config');

exports.getAll = async (req) => {
    try {
        const { page = 1, limit = 10, sort = 'category_name:asc' } = req.query;
        const offset = (page - 1) * limit;
        const [sortField, sortOrder] = sort.split(':');

        const query = `
            SELECT 
                category_id,
                category_name,
                image_path,
                created_at
            FROM categories 
            WHERE is_deleted = 0 AND is_active = 1
            ORDER BY ${sortField} ${sortOrder}
            LIMIT ? OFFSET ?
        `;

        const countQuery = `
            SELECT COUNT(*) as total
            FROM categories
            WHERE is_deleted = 0 AND is_active = 1
        `;

        const [countResult] = await db.query(countQuery);
        const total = countResult[0].total;
        const total_pages = Math.ceil(total / limit);

        const [results] = await db.query(query, [parseInt(limit), offset]);

        return {
            data: results,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                total_pages
            }
        };
    } catch (error) {
        throw error;
    }
};

exports.getById = async (req) => {
    try {
        const { id } = req.params;

        const query = `
            SELECT 
                category_id,
                category_name,
                image_path,
                created_at
            FROM categories 
            WHERE category_id = ? AND is_deleted = 0 AND is_active = 1
        `;

        const [results] = await db.query(query, [id]);

        if (results.length === 0) {
            throw new Error('Category not found');
        }

        return results[0];
    } catch (error) {
        throw error;
    }
}; 