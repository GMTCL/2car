const knex = require('./config/knex.config');

async function deleteReturnMenuOnly() {
    try {
        console.log('🔍 Deleting only return menu (id: 2)...');
        
        // Delete only menu with id 2 (รับรถคืน)
        const result = await knex.knex('menus')
            .where({ id: 2 })
            .delete();
        
        console.log(`✅ Deleted menu id 2 (รับรถคืน): ${result} rows`);
        console.log('✅ Return menu deleted successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

deleteReturnMenuOnly();
