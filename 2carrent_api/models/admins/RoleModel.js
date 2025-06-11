const RoleModel = function () { };
const knex = require("../../config/knex.config");
const { generateToken } = require("../../middleware/auth");

RoleModel.getRole = async (req, result) => {
    try {
        const res = await knex.knex("roles").select('*');
        if (res) {
            result(null, res);
        } else {
            result("Roles not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};

module.exports = RoleModel;