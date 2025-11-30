const knex = require('./config/knex.config').knex;

async function testLogin() {
    try {
        // Check if admin exists
        const admin = await knex('admins')
            .where({ email: 'admin@2carrent.com' })
            .first();

        if (!admin) {
            console.log('Admin user not found');
            process.exit(1);
        }

        console.log('Admin user found:');
        console.log('Email:', admin.email);
        console.log('Password in DB:', admin.password);
        console.log('Expected password: Admin@123456');
        console.log('Match:', admin.password === 'Admin@123456');

        // Try login
        const loginAdmin = await knex('admins')
            .where({ email: 'admin@2carrent.com', password: 'Admin@123456' })
            .first();

        if (loginAdmin) {
            console.log('\nLogin successful!');
            console.log('Admin data:', loginAdmin);
        } else {
            console.log('\nLogin failed - password mismatch');
        }

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

testLogin();
