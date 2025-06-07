const LocationModel = function () { };
const knex = require("../../config/knex.config");
const table = "locations"

LocationModel.getLocation = async (req, result) => {
    try {
        let col = ["*"];
        let res = await knex.knex(table)
            .select(col)
            .where("is_deleted", 0)
        if (res) {
            result(null, res);
        } else {
            result("Locations not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};

module.exports = LocationModel;