const mysql = require('mysql');

const pool = mysql.createPool({
    connectionLimit: 50,
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PWD,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    waitForConnections: false
});

module.exports = pool;
