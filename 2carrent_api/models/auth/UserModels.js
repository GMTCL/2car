const knex = require('../../config/knex.config');

class UserModel {
    static async findByEmail(email) {
        try {
            const user = await knex.knex('users')
                .where({ email: email })
                .first();
            return user;
        } catch (error) {
            console.error('Error finding user by email:', error);
            throw error;
        }
    }

    static async create(userData) {
        try {
            const [userId] = await knex.knex('users').insert({
                email: userData.email,
                first_name: userData.first_name,
                last_name: userData.last_name,
                profile_image: userData.profile_image,
                password: userData.password,
                is_google_user: userData.is_google_user,
                phone: userData.phone || null,
                role: userData.role || 'customer'
            });

            const newUser = await knex.knex('users')
                .where({ id: userId })
                .first();

            return newUser;
        } catch (error) {
            console.error('Error creating user:', error);
            throw error;
        }
    }

    static async update(id, userData) {
        try {
            const result = await knex.knex('users')
                .where({ id: id })
                .update({
                    first_name: userData.first_name,
                    last_name: userData.last_name,
                    profile_image: userData.profile_image,
                    phone: userData.phone || null
                });

            if (result === 0) {
                throw new Error('User not found');
            }

            const updatedUser = await knex.knex('users')
                .where({ id: id })
                .first();

            return updatedUser;
        } catch (error) {
            console.error('Error updating user:', error);
            throw error;
        }
    }
}

module.exports = UserModel; 