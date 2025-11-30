const knex = require('./config/knex.config').knex;
const bcrypt = require('bcryptjs');

async function createAdmin() {
    try {
        // Delete existing admin
        await knex('admins')
            .where({ email: 'admin@2carrent.com' })
            .del();

        // Hash password
        const hashedPassword = await bcrypt.hash('Admin@123456', 10);

        // Create new admin user with hashed password
        const adminData = {
            email: 'admin@2carrent.com',
            password: hashedPassword,
            first_name: 'Admin',
            last_name: '2CarRent',
            created_at: new Date(),
            updated_at: new Date()
        };

        const result = await knex('admins').insert(adminData);
        console.log('Admin user created successfully');
        console.log('Email: admin@2carrent.com');
        console.log('Password: Admin@123456');
        console.log('Hashed password:', hashedPassword);
        process.exit(0);
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
}

createAdmin();
