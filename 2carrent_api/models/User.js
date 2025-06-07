//model User.js เก่าไม่ใช้ครับ อันเก่าผมทำไว้เปลี่ยนไปใช้ google login กับ facebook
const db = require('../config/database');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

class User {
  constructor(userData) {
    this.first_name = userData.first_name;
    this.last_name = userData.last_name;
    this.email = userData.email;
    this.password = userData.password;
    this.phone = userData.phone;
    this.user_id = userData.user_id;
  }

  // Find user by email
  static async findByEmail(email) {
    try {
      const [rows] = await db.execute(
        'SELECT * FROM users WHERE email = ? AND is_deleted = 0 AND is_active = 1',
        [email]
      );
      if (rows.length === 0) {
        return null;
      }
      return new User(rows[0]);
    } catch (error) {
      console.error('Error finding user by email:', error);
      throw error;
    }
  }

  // Find user by ID
  static async findById(id) {
    try {
      const [rows] = await db.execute(
        'SELECT * FROM users WHERE user_id = ? AND is_deleted = 0 AND is_active = 1',
        [id]
      );
      if (rows.length === 0) {
        return null;
      }
      return new User(rows[0]);
    } catch (error) {
      console.error('Error finding user by ID:', error);
      throw error;
    }
  }

  // Register new user
  async register() {
    try {
      // Check if user already exists
      const existingUser = await User.findByEmail(this.email);
      if (existingUser) {
        throw new Error('อีเมลนี้ถูกใช้งานแล้ว');
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);

      // Insert user into database
      const [result] = await db.execute(
        'INSERT INTO users (first_name, last_name, email, password, phone) VALUES (?, ?, ?, ?, ?)',
        [this.first_name, this.last_name, this.email, this.password, this.phone]
      );

      this.user_id = result.insertId;
      return this;
    } catch (error) {
      console.error('Error registering user:', error);
      throw error;
    }
  }

  // Authenticate user (check password)
  async authenticate(password) {
    try {
      const isMatch = await bcrypt.compare(password, this.password);
      if (!isMatch) {
        return false;
      }
      return true;
    } catch (error) {
      console.error('Error authenticating user:', error);
      throw error;
    }
  }

  // Generate JWT token
  generateToken() {
    const payload = {
      user: {
        id: this.user_id,
        email: this.email
      }
    };

    return jwt.sign(
      payload,
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );
  }

  // Get user data (without password)
  toJSON() {
    return {
      user_id: this.user_id,
      first_name: this.first_name,
      last_name: this.last_name,
      email: this.email,
      phone: this.phone
    };
  }

  // Update user profile
  async updateProfile(updateData) {
    try {
      const { first_name, last_name, phone } = updateData;
      
      const [result] = await db.execute(
        'UPDATE users SET first_name = ?, last_name = ?, phone = ? WHERE user_id = ?',
        [first_name, last_name, phone, this.user_id]
      );

      this.first_name = first_name;
      this.last_name = last_name;
      this.phone = phone;

      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error updating user profile:', error);
      throw error;
    }
  }

  // Change user password
  async changePassword(currentPassword, newPassword) {
    try {
      // Verify current password
      const isMatch = await this.authenticate(currentPassword);
      if (!isMatch) {
        throw new Error('รหัสผ่านปัจจุบันไม่ถูกต้อง');
      }

      // Hash new password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);

      // Update password in database
      const [result] = await db.execute(
        'UPDATE users SET password = ? WHERE user_id = ?',
        [hashedPassword, this.user_id]
      );

      return result.affectedRows > 0;
    } catch (error) {
      console.error('Error changing password:', error);
      throw error;
    }
  }
}

module.exports = User; 