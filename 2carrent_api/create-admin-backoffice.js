const knex = require('./config/knex.config');
const bcrypt = require('bcryptjs');

async function createAdminBackoffice() {
    try {
        console.log('🔍 Creating admin account for backoffice...');
        
        // Check if admin already exists
        const existingAdmin = await knex.knex('admins')
            .where({ email: 'admin@2carrent.com' })
            .first();

        if (existingAdmin) {
            console.log('✅ Admin already exists, updating password...');
            
            const hashedPassword = await bcrypt.hash('Admin@123456', 10);
            
            await knex.knex('admins')
                .where({ email: 'admin@2carrent.com' })
                .update({
                    password: hashedPassword,
                    updated_at: new Date()
                });
            
            console.log('✅ Admin password updated successfully');
            console.log('Email: admin@2carrent.com');
            console.log('Password: Admin@123456');
        } else {
            console.log('✅ Creating new admin account...');
            
            const hashedPassword = await bcrypt.hash('Admin@123456', 10);
            
            const [id] = await knex.knex('admins').insert({
                email: 'admin@2carrent.com',
                password: hashedPassword,
                first_name: 'Admin',
                last_name: 'User',
                role: 'admin',
                is_active: 1,
                created_at: new Date(),
                updated_at: new Date()
            });
            
            console.log('✅ Admin account created successfully');
            console.log('ID:', id);
            console.log('Email: admin@2carrent.com');
            console.log('Password: Admin@123456');
        }
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

createAdminBackoffice();
