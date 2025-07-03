const db = require("../config/db.config");
const bcrypt = require("bcryptjs");

const User = function(user) {

    this.password = user.password;
    this.email = user.email;
    this.role = user.role;
    
};

User.create = async (newUser) => {
    try {
        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newUser.password, salt);
        newUser.password = hashedPassword;

        const [result] = await db.execute(
            "INSERT INTO users ( password, email, role) VALUES (?, ?, ?)",
            [newUser.password, newUser.email, newUser.role]
        );
        return { id: result.insertId, ...newUser };
    } catch (error) {
        throw error;
    }
};

User.findByUsername = async (username) => {
    try {
        const [rows] = await db.execute("SELECT * FROM users WHERE username = ?", [username]);
        return rows[0];
    } catch (error) {
        throw error;
    }
};

User.findByEmail = async (email) => {
    console.log(email);
    try {
        const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
        console.log(rows);
        return rows[0] || [];
        
    } catch (error) {
        throw error;
    }
};

User.findById = async (id) => {
    try {
        const [rows] = await db.execute("SELECT * FROM users WHERE id = ?", [id]);
        return rows[0];
    } catch (error) {
        throw error;
    }
};



User.prototype.save = async function() {
    try {
        if (this.id) {
            // Update existing user
            const [result] = await db.execute(
                "UPDATE users SET email = ?, role = ?, status = ? WHERE id = ?",
                [this.email, this.role, this.status, this.id]
            );
            return result.affectedRows > 0;
        } else {
            // Create new user
            const [result] = await db.execute(
                "INSERT INTO users (username, password, email, role, status) VALUES (?, ?, ?, ?, ?)",
                [this.username, this.password, this.email, this.role, this.status]
            );
            this.id = result.insertId;
            return true;
        }
    } catch (error) {
        throw error;
    }
};

module.exports = User; 