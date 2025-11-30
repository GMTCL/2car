const knex = require('./config/knex.config');

async function addDashboardMenu() {
    try {
        console.log('🔍 Checking if dashboard menu exists...');
        
        // Check if dashboard menu already exists
        const existingMenu = await knex.knex('menus')
            .where({ href: '/dashboard' })
            .first();

        if (existingMenu) {
            console.log('✅ Dashboard menu already exists');
            process.exit(0);
        }

        // Get the highest sort value
        const [{ maxSort }] = await knex.knex('menus')
            .max('sort as maxSort');

        // Insert dashboard menu
        const [id] = await knex.knex('menus').insert({
            name: 'Dashboard',
            href: '/dashboard',
            icon: 'ChartPieIcon',
            parent_id: null,
            sort: 1
        });

        console.log('✅ Dashboard menu added successfully with ID:', id);

        // Get all roles
        const roles = await knex.knex('roles').select('id');

        // Add permissions for all roles
        for (const role of roles) {
            await knex.knex('role_menu_permissions').insert({
                role_id: role.id,
                menu_id: id,
                permission_id: 1 // view permission
            });
        }

        console.log('✅ Dashboard menu permissions added for all roles');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

addDashboardMenu();
