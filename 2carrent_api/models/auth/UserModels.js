const db = require('../../config/database');

class UserModel {
    static async findByEmail(email) {
        try {
            const [rows] = await db.query(
                'SELECT * FROM users WHERE email = ?',
                [email]
            );
            return rows[0];
        } catch (error) {
            console.error('Error finding user by email:', error);
            throw error;
        }
    }

    static async create(userData) {
        try {
            const [result] = await db.query(
                'INSERT INTO users (email, first_name, last_name, profile_image, password, is_google_user) VALUES (?, ?, ?, ?, ?, ?)',
                [
                    userData.email,
                    userData.first_name,
                    userData.last_name,
                    userData.profile_image,
                    userData.password,
                    userData.is_google_user
                ]
            );

            const [newUser] = await db.query(
                'SELECT * FROM users WHERE id = ?',
                [result.insertId]
            );

            return newUser[0];
        } catch (error) {
            console.error('Error creating user:', error);
            throw error;
        }
    }

    static async update(id, userData) {
        try {
            const [result] = await db.query(
                'UPDATE users SET first_name = ?, last_name = ?, profile_image = ? WHERE id = ?',
                [
                    userData.first_name,
                    userData.last_name,
                    userData.profile_image,
                    id
                ]
            );

            if (result.affectedRows === 0) {
                throw new Error('User not found');
            }

            const [updatedUser] = await db.query(
                'SELECT * FROM users WHERE id = ?',
                [id]
            );

            return updatedUser[0];
        } catch (error) {
            console.error('Error updating user:', error);
            throw error;
        }
    }
}

module.exports = UserModel; 