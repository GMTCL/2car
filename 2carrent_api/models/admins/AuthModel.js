const AuthModel = function () { };
const knex = require("../../config/knex.config");
const { generateToken } = require("../../middleware/auth");

AuthModel.login = async (req, result) => {
    try {
        const { email, password, } = req.body;
        const res = await knex.knex("admins").where({ email, password }).first();
        if (res) {
            delete res.password;
            result(null, { token: generateToken(res.admin_id), user_data: res });
        } else {
            result("Invalid email or password", null);
        }
    } catch (error) {
        result(error, null);
    }
};

AuthModel.checkToken = async (req, result) => {
    const { user_id } = req.headers;
    try {
        let col = ["first_name", "last_name", "email"];
        let res = await knex
            .knex("admins")
            .select(col)
            .where("admin_id", user_id)
            .first();
        result(null, res);
    } catch (error) {
        result(error, null);
    }
};

module.exports = AuthModel;