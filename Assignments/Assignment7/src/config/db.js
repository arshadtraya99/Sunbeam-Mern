const dotenv = require("dotenv");
const mysql = require("mysql2/promise");

dotenv.config();

const db = mysql.createPool({
    host: process.env.DB_Host,
    user: process.env.DB_user,
    password: process.env.DB_pass,
    port: process.env.DB_port || 3306,
    database: process.env.DB_name,

    connectionLimit: 10,
    waitForConnections: true,

    allowPublicKeyRetrieval: true
});

module.exports = db;