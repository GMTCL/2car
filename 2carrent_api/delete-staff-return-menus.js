const knex = require('./config/knex.config');

async function deleteStaffReturnMenus() {
    try {
        console.log('🔍 Deleting staff return menus (id: 13, 14)...');
        
        // Delete menu id 13 (พนักงานรับรถ)
        const result1 = await knex.knex('menus')
            .where({ id: 13 })
            .delete();
        
        console.log(`✅ Deleted menu id 13 (พนักงานรับรถ): ${result1} rows`);

        // Delete menu id 14 (เพิ่มข้อมูลรับรถ)
        const result2 = await knex.knex('menus')
            .where({ id: 14 })
            .delete();
        
        console.log(`✅ Deleted menu id 14 (เพิ่มข้อมูลรับรถ): ${result2} rows`);

        console.log('✅ Staff return menus deleted successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

deleteStaffReturnMenus();
