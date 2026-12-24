const db = require('../config/db');

async function getAllUsers(req, res) {
    try {
        const sql = 'SELECT * FROM users';
        const [rows] = await db.execute(sql);

        return res.status(200).json({
            success: true,
            data: rows
        });

    } catch(err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

const getUserById = async (req, res) => {
    try {
        const sql = 'SELECT * FROM users WHERE user_id = ?';

        const [rows] = await db.execute(sql, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: rows[0]
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
const getUserByEmail = async (req, res) => {
    try {
        const sql = 'SELECT * FROM users WHERE email = ?';
        const email = req.query.email;
        const [rows] = await db.execute(sql, [email]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: rows[0]
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const updateUser = async (req, res) => {
    try {
        const sql = 'update users set name = ? where user_id = ?';
        const name = req.body.name;
        const [rows] = await db.execute(sql, [name , req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: rows[0]
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const updateStatus = async (req, res) => {
    try {
        const sql = 'update users set status = ? where user_id = ?';
        const status = req.body.status;
        const [rows] = await db.execute(sql, [status , req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: rows[0]
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const deleteUser = async (req, res) => {
    try {
        const sql = 'Delete from users where user_id = ?';
        const [rows] = await db.execute(sql, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: rows[0]
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
const insertuser = async (req, res) => {
    try {
        const sql = `INSERT INTO users 
        (name, email, password, phone, designation, role, status) 
        VALUES (?, ?, ?, ?, ?, ?, ?)`;

        const {
            name,
            email,
            password,
            phone,
            designation,
            role,
            status
        } = req.body;
        console.log(req.body)
        const [result] = await db.execute(sql, [
            name,
            email,
            password,
            phone,
            designation,
            role,
            status
        ]);

        if (result.affectedRows === 0) {
            return res.status(400).json({
                success: false,
                message: "User insertion failed"
            });
        }

        return res.status(201).json({
            success: true,
            message: "User created successfully",
            data: {
                userId: result.insertId
            }
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


module.exports = { getAllUsers , getUserById , getUserByEmail , updateUser , updateStatus , deleteUser , insertuser};