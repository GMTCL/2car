const knex = require('./config/knex.config');

async function addDailyMenuPermissions() {
    try {
        console.log('🔍 Adding permissions for Daily menus...');
        
        // Get admin role id
        const adminRole = await knex.knex('roles')
            .where({ name: 'admin' })
            .first();
        
        if (!adminRole) {
            console.log('❌ Admin role not found');
            process.exit(1);
        }

        console.log(`Admin role id: ${adminRole.id}`);

        // Add permission for Daily Send list (id: 22)
        await knex.knex('role_menu_permissions').insert({
            role_id: adminRole.id,
            menu_id: 22,
            permission_id: 1
        });
        
        console.log('✅ Added permission for Daily Send list (id: 22)');

        // Add permission for Daily Return list (id: 23)
        await knex.knex('role_menu_permissions').insert({
            role_id: adminRole.id,
            menu_id: 23,
            permission_id: 1
        });
        
        console.log('✅ Added permission for Daily Return list (id: 23)');

        console.log('✅ Daily menu permissions added successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

addDailyMenuPermissions();
