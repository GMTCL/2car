const knex = require('./config/knex.config').knex;

async function mergeCarMenus() {
    try {
        console.log('Starting menu merge...');

        // 1. Get all three menus
        const categoryMenu = await knex('menus')
            .where({ href: '/category' })
            .first();

        const carsMenu = await knex('menus')
            .where({ href: '/cars' })
            .first();

        const carModelMenu = await knex('menus')
            .where({ href: '/car-model' })
            .first();

        if (!categoryMenu || !carsMenu || !carModelMenu) {
            console.error('One or more menus not found');
            console.log('Category:', categoryMenu?.id);
            console.log('Cars:', carsMenu?.id);
            console.log('Car Model:', carModelMenu?.id);
            process.exit(1);
        }

        console.log('Found all three menus');

        // 2. Revert cars and car-model to have no parent (remove dropdown)
        await knex('menus')
            .where({ id: carsMenu.id })
            .update({ parent_id: null });

        await knex('menus')
            .where({ id: carModelMenu.id })
            .update({ parent_id: null });

        console.log('Reverted dropdown structure');

        // 3. Delete the category menu (จัดการประเภทรถ)
        await knex('menus')
            .where({ id: categoryMenu.id })
            .del();

        console.log('Deleted category menu');

        // 4. Rename cars menu to include all three functions
        await knex('menus')
            .where({ id: carsMenu.id })
            .update({ 
                name: 'จัดการรถ & ประเภท & รุ่น',
                href: '/cars'
            });

        console.log('Renamed cars menu to combined menu');

        // 5. Delete car-model menu
        await knex('menus')
            .where({ id: carModelMenu.id })
            .del();

        console.log('Deleted car-model menu');

        // 6. Display the updated menu structure
        const allMenus = await knex('menus')
            .orderBy('sort', 'asc');

        console.log('\nUpdated menu structure:');
        allMenus.forEach(menu => {
            const indent = menu.parent_id ? '  └─ ' : '';
            console.log(`${indent}${menu.name} (${menu.href})`);
        });

        console.log('\nMenu merge completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error merging menus:', error);
        process.exit(1);
    }
}

mergeCarMenus();
