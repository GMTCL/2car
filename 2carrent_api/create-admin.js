const knex = require('./config/knex.config').knex;

async function createAdmin() {
    try {
        // Check if admin already exists
        const existingAdmin = await knex('admins')
            .where({ email: 'admin@2carrent.com' })
            .first();

        if (existingAdmin) {
            console.log('Admin user already exists');
            process.exit(0);
        }

        // Create new admin user
        const adminData = {
            email: 'admin@2carrent.com',
            password: 'Admin@123456',
            first_name: 'Admin',
            last_name: '2CarRent',
            created_at: new Date(),
            updated_at: new Date()
        };

        const result = await knex('admins').insert(adminData);
        console.log('Admin user created successfully');
        console.log('Email: admin@2carrent.com');
        console.log('Password: Admin@123456');
        process.exit(0);
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
}

createAdmin();
