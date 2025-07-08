const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: "thsv73.hostatom.com",
    user: "nakade_2carrent_prod",
    password: "e6Iom5_65",
    database: "nakade_2carrent_prod",
    waitForConnections: true, //ถ้าไม่มีการเชื่อมต่อจะรอ
    connectionLimit: 10, //ความจุของการเชื่อมต่อ
    queueLimit: 0 //ความจุของการรอ
});

module.exports = pool;


//Production on cusotmer hosting
// const mysql = require('mysql2/promise'); 

// const pool = mysql.createPool({
//     host: "localhost",
//     user: "admin_2carrents",
//     password: "BDEntwew4c7ap#5!",
//     database: "admin_2carrents",
//     port: 3306,
//     waitForConnections: true, //ถ้าไม่มีการเชื่อมต่อจะรอ
//     connectionLimit: 10, //ความจุของการเชื่อมต่อ
//     queueLimit: 0 //ความจุของการรอ
// });



// module.exports = pool;

