const knex = require('./config/knex.config');

async function restoreMenus() {
    try {
        console.log('🔍 Restoring deleted menus...');
        
        // Restore menu id 3 (car deverliry)
        const result1 = await knex.knex('menus').insert({
            id: 3,
            name: 'car deverliry',
            href: '/staff-return',
            icon: 'UserIcon',
            parent_id: null,
            sort: 3
        });
        
        console.log(`✅ Restored menu id 3 (car deverliry)`);

        // Restore menu id 6 (จัดการรถ & ประเภท & รุ่น)
        const result2 = await knex.knex('menus').insert({
            id: 6,
            name: 'จัดการรถ & ประเภท & รุ่น',
            href: '/cars',
            icon: 'Car',
            parent_id: null,
            sort: 6
        });
        
        console.log(`✅ Restored menu id 6 (จัดการรถ & ประเภท & รุ่น)`);

        // Restore child menus of id 3
        const result3 = await knex.knex('menus').insert([
            {
                id: 13,
                name: 'พนักงานรับรถ',
                href: '/staff-return/list',
                icon: 'CarFront',
                parent_id: 3,
                sort: 1
            },
            {
                id: 14,
                name: 'เพิ่มข้อมูลรับรถ',
                href: '/staff-return/add',
                icon: 'ArrowDownOnSquareStackIcon',
                parent_id: 3,
                sort: 2
            }
        ]);
        
        console.log(`✅ Restored child menus of id 3`);

        console.log('✅ All menus restored successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

restoreMenus();
