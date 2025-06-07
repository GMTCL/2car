const dbConfig = require("./db.config.js");

var knex = require('knex')({
    client: 'mysql2',
    connection: {
        host: dbConfig.HOST,
        user: dbConfig.USER,
        password: dbConfig.PASSWORD,
        database: dbConfig.DB,
        port: dbConfig.Port
    }
});



module.exports.knex = knex;