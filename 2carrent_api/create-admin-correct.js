const knex = require('./config/knex.config').knex;
const bcrypt = require('bcryptjs');

async function createAdmin() {
    try {
        // Hash password
        const hashedPassword = await bcrypt.hash('Admin@123456', 10);

        // Create new admin user with correct column names
        const adminData = {
            username: 'admin@2carrent.com',
            email: 'admin@2carrent.com',
            password: hashedPassword,
            firstName: 'Admin',
            lastName: '2CarRent',
            role: 'admin',
            status: 'active'
        };

        const result = await knex('admins').insert(adminData);
        console.log('Admin user created successfully');
        console.log('Username: admin@2carrent.com');
        console.log('Email: admin@2carrent.com');
        console.log('Password: Admin@123456');
        process.exit(0);
    } catch (error) {
        console.error('Error creating admin:', error.message);
        process.exit(1);
    }
}

createAdmin();
