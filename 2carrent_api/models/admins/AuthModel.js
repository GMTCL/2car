const AuthModel = function () { };
const knex = require("../../config/knex.config");
const { generateToken } = require("../../middleware/auth");
const bcrypt = require('bcryptjs');

AuthModel.login = async (req, result) => {
    try {
        const { email, password } = req.body;
        console.log('Login attempt:', { email, password });
        
        const res = await knex.knex("admins").where({ email }).first();
        console.log('Admin found:', res ? 'yes' : 'no');
        
        if (!res) {
            console.log('Admin not found for email:', email);
            result("Invalid email or password", null);
            return;
        }

        // Compare password with bcrypt hash
        console.log('Comparing passwords...');
        const isPasswordValid = await bcrypt.compare(password, res.password);
        console.log('Password valid:', isPasswordValid);
        
        if (!isPasswordValid) {
            console.log('Password mismatch for email:', email);
            result("Invalid email or password", null);
            return;
        }

        delete res.password;
        
        // Generate token
        const token = generateToken(res.admin_id);
        
        console.log('Login successful for:', email);
        result(null, { token: token, user_data: res });
    } catch (error) {
        console.error('Login error:', error);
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