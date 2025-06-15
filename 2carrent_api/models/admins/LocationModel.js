const LocationModel = function () { };
const knex = require("../../config/knex.config");
const table = "locations";

// Create new Location
LocationModel.create = async (req, result) => {
    try {
        const { location_name, is_active = true } = req.body;
        const body = {
            location_name,
            is_active,
            is_deleted: 0,
            created_at: new Date(),
            updated_at: new Date(),
            updated_by: 0
        };
        const [location_id] = await knex.knex(table).insert(body);
        result(null, { location_id, ...body });
    } catch (error) {
        console.error('Error in create:', error);
        result(error.message, null);
    }
};

// Get all locations with pagination
LocationModel.getAll = async (req, result) => {
    try {
        const { page = 1, limit = 10, search, all } = req.query;

        let col = [
            "locations.location_id",
            "locations.location_name",
            "locations.is_active",
            "locations.is_deleted",
            "locations.created_at",
            "locations.updated_at",
            "locations.updated_by",
            knex.knex.raw("COUNT(*) OVER() as total_records")
        ];

        let query = knex.knex(table)
            .select(col)
            .where('locations.is_deleted', 0);

        // Add search condition if search parameter exists
        if (search) {
            query = query.where(function () {
                this.where('locations.location_name', 'LIKE', `%${search}%`);
            });
        }

        // If all=true, return all records without pagination
        if (all === 'true') {
            const locations = await query.orderBy('locations.created_at', 'desc');

            // Clean up results by removing window function columns
            const cleanLocations = locations.map(location => {
                const { total_records, ...cleanLocation } = location;
                return cleanLocation;
            });

            return result(null, {
                data: cleanLocations,
                total: cleanLocations.length
            });
        }

        // Otherwise, handle pagination
        const offset = (parseInt(page) - 1) * parseInt(limit);

        // Get paginated results
        const locations = await query
            .orderBy('locations.created_at', 'desc')
            .limit(parseInt(limit))
            .offset(offset);

        // Calculate totals from first result
        const totalRecords = locations.length > 0 ? locations[0].total_records : 0;

        // Clean up results by removing window function columns
        const cleanLocations = locations.map(location => {
            const { total_records, ...cleanLocation } = location;
            return cleanLocation;
        });

        result(null, {
            data: cleanLocations,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: parseInt(totalRecords),
                total_pages: Math.ceil(totalRecords / parseInt(limit))
            }
        });
    } catch (error) {
        console.error('Error in getAll:', error);
        result(error.message, null);
    }
};

// Get Location by ID
LocationModel.getById = async (req, result) => {
    try {
        const { id } = req.params;
        const location = await knex.knex(table)
            .where({ 'locations.location_id': id, 'locations.is_deleted': 0 })
            .first();
        if (!location) {
            result('Location not found', null);
            return;
        }
        result(null, location);
    } catch (error) {
        console.error('Error in getById:', error);
        result(error.message, null);
    }
};

// Update Location
LocationModel.update = async (req, result) => {
    try {
        const { id } = req.params;
        const { location_name, is_active } = req.body;
        const body = {
            location_name,
            is_active,
            updated_at: new Date(),
            updated_by: 0
        };
        const updated = await knex.knex(table)
            .where({ 'locations.location_id': id, 'locations.is_deleted': 0 })
            .update(body);
        if (!updated) {
            result('Location not found', null);
            return;
        }
        result(null, { location_id: id, ...body });
    } catch (error) {
        console.error('Error in update:', error);
        result(error.message, null);
    }
};

// Soft delete Location
LocationModel.delete = async (req, result) => {
    try {
        const { id } = req.params;
        const deleted = await knex.knex(table)
            .where({ 'locations.location_id': id, 'locations.is_deleted': 0 })
            .update({ 
                is_deleted: 1,
                updated_at: new Date(),
                updated_by: 0
            });
        if (!deleted) {
            result('Location not found', null);
            return;
        }
        result(null, { message: 'Location deleted successfully' });
    } catch (error) {
        console.error('Error in delete:', error);
        result(error.message, null);
    }
};

module.exports = LocationModel;