const AuthModel = function () { };
const knex = require("../../config/knex.config");
const { generateToken } = require("../../middleware/auth");

AuthModel.login = async (req, result) => {
    try {
        const { email, password, } = req.body;
        const res = await knex.knex("admins").where({ email, password }).first();
        if (res) {
            delete res.password;
            
            // Generate token
            const token = generateToken(res.admin_id);
            
            // Remove old tokens for this user
            await knex.knex("access_token")
                .where({ user_id: res.admin_id })
                .del();
            
            // Store new token in access_token table
            await knex.knex("access_token").insert({
                token: token,
                user_id: res.admin_id,
                update_as: new Date()
            });
            
            result(null, { token: token, user_data: res });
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

AuthModel.logout = async (req, result) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (token) {
            // Remove token from access_token table
            await knex.knex("access_token")
                .where({ token: token })
                .del();
        }
        result(null, { message: "ออกจากระบบสำเร็จ" });
    } catch (error) {
        result(error, null);
    }
};

module.exports = AuthModel;