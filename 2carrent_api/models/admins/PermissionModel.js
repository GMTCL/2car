const PermissionModel = function () { };
const knex = require("../../config/knex.config");
const { generateToken } = require("../../middleware/auth");

PermissionModel.getPermission = async (req, result) => {
    try {
        const res = await knex.knex("permissions").select('*');
        if (res) {
            result(null, res);
        } else {
            result("Permission not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};

module.exports = PermissionModel;