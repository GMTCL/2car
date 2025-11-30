const knex = require('./config/knex.config');

async function restoreMissingMenus() {
    try {
        console.log('🔍 Checking for missing menus...');
        
        // Check if menu id 3 exists
        const menu3 = await knex.knex('menus').where({ id: 3 }).first();
        if (!menu3) {
            console.log('❌ Menu id 3 not found, inserting...');
            await knex.knex('menus').insert({
                id: 3,
                name: 'car deverliry',
                href: '/staff-return',
                icon: 'UserIcon',
                parent_id: null,
                sort: 3
            });
            console.log('✅ Inserted menu id 3');
        } else {
            console.log('✅ Menu id 3 already exists');
        }

        // Check if menu id 6 exists
        const menu6 = await knex.knex('menus').where({ id: 6 }).first();
        if (!menu6) {
            console.log('❌ Menu id 6 not found, inserting...');
            await knex.knex('menus').insert({
                id: 6,
                name: 'จัดการรถ & ประเภท & รุ่น',
                href: '/cars',
                icon: 'Car',
                parent_id: null,
                sort: 6
            });
            console.log('✅ Inserted menu id 6');
        } else {
            console.log('✅ Menu id 6 already exists');
        }

        // Check if menu id 13 exists
        const menu13 = await knex.knex('menus').where({ id: 13 }).first();
        if (!menu13) {
            console.log('❌ Menu id 13 not found, inserting...');
            await knex.knex('menus').insert({
                id: 13,
                name: 'พนักงานรับรถ',
                href: '/staff-return/list',
                icon: 'CarFront',
                parent_id: 3,
                sort: 1
            });
            console.log('✅ Inserted menu id 13');
        } else {
            console.log('✅ Menu id 13 already exists');
        }

        // Check if menu id 14 exists
        const menu14 = await knex.knex('menus').where({ id: 14 }).first();
        if (!menu14) {
            console.log('❌ Menu id 14 not found, inserting...');
            await knex.knex('menus').insert({
                id: 14,
                name: 'เพิ่มข้อมูลรับรถ',
                href: '/staff-return/add',
                icon: 'ArrowDownOnSquareStackIcon',
                parent_id: 3,
                sort: 2
            });
            console.log('✅ Inserted menu id 14');
        } else {
            console.log('✅ Menu id 14 already exists');
        }

        console.log('✅ All missing menus restored successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

restoreMissingMenus();
