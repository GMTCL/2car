const knex = require('./config/knex.config');

async function checkMenuPermissions() {
    try {
        console.log('🔍 Checking menu permissions...');
        
        // Get all role_menu_permissions for menus 3 and 6
        const permissions = await knex.knex('role_menu_permissions')
            .whereIn('menu_id', [3, 6])
            .select('*');
        
        console.log('Current permissions for menus 3 and 6:');
        console.log(permissions);

        // Get admin role id
        const adminRole = await knex.knex('roles')
            .where({ name: 'admin' })
            .first();
        
        console.log('\nAdmin role:', adminRole);

        if (adminRole) {
            // Check if admin has permission for menus 3 and 6
            const adminPerms = await knex.knex('role_menu_permissions')
                .where({ role_id: adminRole.id })
                .whereIn('menu_id', [3, 6])
                .select('*');
            
            console.log('\nAdmin permissions for menus 3 and 6:');
            console.log(adminPerms);

            if (adminPerms.length === 0) {
                console.log('\n❌ Admin does not have permission for menus 3 and 6');
                console.log('Adding permissions...');
                
                await knex.knex('role_menu_permissions').insert([
                    {
                        role_id: adminRole.id,
                        menu_id: 3,
                        permission_id: 1
                    },
                    {
                        role_id: adminRole.id,
                        menu_id: 6,
                        permission_id: 1
                    }
                ]);
                
                console.log('✅ Permissions added');
            }
        }

        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

checkMenuPermissions();
