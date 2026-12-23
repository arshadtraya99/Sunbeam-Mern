const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config()
const db = mysql.createPool({
    host : process.env.DB_Host,
    user : process.env.DB_user,
    port : process.env.DB_Port || 3306,
    password : process.env.DB_pass,
    database : process.env.DB_name,
})

module.exports = db;
