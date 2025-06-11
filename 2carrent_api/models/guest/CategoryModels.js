const knex = require("../../config/knex.config").knex;

exports.getAll = async (req) => {
  try {
    const { page = 1, limit = 10, sort = "category_name:asc" } = req.query;
    const offset = (page - 1) * limit;
    const [sortField, sortOrder] = sort.split(":");

    const query = knex("categories")
      .select("category_id", "category_name", "image_path", "created_at")
      .where({ is_deleted: 0, is_active: 1 })
      .orderBy(sortField, sortOrder)
      .limit(parseInt(limit))
      .offset(offset);

    const countQuery = knex("categories")
      .count("category_id as total")
      .where({ is_deleted: 0, is_active: 1 });

    const [results, countResult] = await Promise.all([query, countQuery]);

    const total = countResult[0].total;
    const total_pages = Math.ceil(total / limit);

    return {
      data: results,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        total_pages,
      },
    };
  } catch (error) {
    throw error;
  }
};

exports.getById = async (req) => {
  try {
    const { id } = req.params;

    const result = await knex("categories")
      .select("category_id", "category_name", "image_path", "created_at")
      .where({
        category_id: id,
        is_deleted: 0,
        is_active: 1,
      })
      .first();

    if (!result) {
      throw new Error("Category not found");
    }

    return result;
  } catch (error) {
    throw error;
  }
};
