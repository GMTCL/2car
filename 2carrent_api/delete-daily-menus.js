const knex = require('./config/knex.config');

async function deleteDailyMenus() {
    try {
        console.log('🔍 Finding Daily Send list and Daily Return list menus...');
        
        // Find menus with parent_id = 3 (car deverliry)
        const childMenus = await knex.knex('menus')
            .where({ parent_id: 3 })
            .select('*');
        
        console.log('Child menus of car deverliry (id: 3):');
        console.log(childMenus);

        // Find and delete Daily Send list and Daily Return list
        const dailySendMenu = childMenus.find(m => m.name.includes('Daily Send'));
        const dailyReturnMenu = childMenus.find(m => m.name.includes('Daily Return'));

        if (dailySendMenu) {
            console.log(`\n🔍 Found Daily Send list menu (id: ${dailySendMenu.id})`);
            await knex.knex('menus').where({ id: dailySendMenu.id }).delete();
            console.log(`✅ Deleted Daily Send list menu (id: ${dailySendMenu.id})`);
        }

        if (dailyReturnMenu) {
            console.log(`\n🔍 Found Daily Return list menu (id: ${dailyReturnMenu.id})`);
            await knex.knex('menus').where({ id: dailyReturnMenu.id }).delete();
            console.log(`✅ Deleted Daily Return list menu (id: ${dailyReturnMenu.id})`);
        }

        if (!dailySendMenu && !dailyReturnMenu) {
            console.log('\n❌ Daily Send list and Daily Return list menus not found');
        }

        console.log('\n✅ Done');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

deleteDailyMenus();
