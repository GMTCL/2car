const dbConfig = {
    HOST: "thsv73.hostatom.com",
    USER: "nakade_2carrent_prod",
    PASSWORD: "e6Iom5_65",
    DB: "nakade_2carrent_prod",
    Port: 3306
};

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