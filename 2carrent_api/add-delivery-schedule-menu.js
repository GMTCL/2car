const knex = require('./config/knex.config');

async function addDeliveryScheduleMenu() {
    try {
        console.log('🔍 Adding Delivery Schedule menu...');
        
        // Add Delivery Schedule menu
        const [menuId] = await knex.knex('menus').insert({
            name: 'Delivery Schedule',
            href: '/staff-return/delivery-schedule',
            icon: 'CalendarIcon',
            parent_id: 3,
            sort: 3
        });
        
        console.log(`✅ Added Delivery Schedule menu (id: ${menuId})`);

        // Get admin role id
        const adminRole = await knex.knex('roles')
            .where({ name: 'admin' })
            .first();
        
        if (adminRole) {
            // Add permission for admin
            await knex.knex('role_menu_permissions').insert({
                role_id: adminRole.id,
                menu_id: menuId,
                permission_id: 1
            });
            
            console.log(`✅ Added permission for admin role`);
        }

        console.log('✅ Delivery Schedule menu added successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

addDeliveryScheduleMenu();
