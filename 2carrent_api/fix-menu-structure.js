const knex = require('./config/knex.config').knex;

async function fixMenuStructure() {
    try {
        console.log('Starting menu structure fix...');

        // 1. Get the category menu ID (จัดการประเภทรถ)
        const categoryMenu = await knex('menus')
            .where({ href: '/category' })
            .first();

        if (!categoryMenu) {
            console.error('Category menu not found');
            process.exit(1);
        }

        console.log('Category menu found:', categoryMenu.id);

        // 2. Update cars menu to be a submenu of category
        const carsMenu = await knex('menus')
            .where({ href: '/cars' })
            .first();

        if (carsMenu) {
            await knex('menus')
                .where({ id: carsMenu.id })
                .update({ parent_id: categoryMenu.id });
            console.log('Updated cars menu to be submenu of category');
        }

        // 3. Update car-model menu to be a submenu of category
        const carModelMenu = await knex('menus')
            .where({ href: '/car-model' })
            .first();

        if (carModelMenu) {
            await knex('menus')
                .where({ id: carModelMenu.id })
                .update({ parent_id: categoryMenu.id });
            console.log('Updated car-model menu to be submenu of category');
        }

        // 4. Display the updated menu structure
        const allMenus = await knex('menus')
            .orderBy('sort', 'asc');

        console.log('\nUpdated menu structure:');
        allMenus.forEach(menu => {
            const indent = menu.parent_id ? '  └─ ' : '';
            console.log(`${indent}${menu.name} (${menu.href}) - parent_id: ${menu.parent_id}`);
        });

        console.log('\nMenu structure fix completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error fixing menu structure:', error);
        process.exit(1);
    }
}

fixMenuStructure();
