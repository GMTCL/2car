const MenuModel = function () { };
const knex = require("../../config/knex.config");

MenuModel.getMenu = async (req, result) => {
    try {
        const res = await knex.knex("menus").select('*');
        if (res) {
            result(null, res);
        } else {
            result("Menu not found", null);
        }
    } catch (error) {
        result(error, null);
    }
};

module.exports = MenuModel;