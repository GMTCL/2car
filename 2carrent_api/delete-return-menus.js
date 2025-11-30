const knex = require('./config/knex.config');

async function deleteReturnMenus() {
    try {
        console.log('🔍 Deleting return-related menus...');
        
        // Delete menu with id 2 (รับรถคืน)
        const result1 = await knex.knex('menus')
            .where({ id: 2 })
            .delete();
        
        console.log(`✅ Deleted menu id 2 (รับรถคืน): ${result1} rows`);

        // Delete menu with id 3 (car deverliry)
        const result2 = await knex.knex('menus')
            .where({ id: 3 })
            .delete();
        
        console.log(`✅ Deleted menu id 3 (car deverliry): ${result2} rows`);

        // Delete menu with id 6 (จัดการรถ & ประเภท & รุ่น)
        const result3 = await knex.knex('menus')
            .where({ id: 6 })
            .delete();
        
        console.log(`✅ Deleted menu id 6 (จัดการรถ & ประเภท & รุ่น): ${result3} rows`);

        // Delete child menus of id 3 (13, 14)
        const result4 = await knex.knex('menus')
            .where('parent_id', 3)
            .delete();
        
        console.log(`✅ Deleted child menus of id 3: ${result4} rows`);

        console.log('✅ All return-related menus deleted successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

deleteReturnMenus();
