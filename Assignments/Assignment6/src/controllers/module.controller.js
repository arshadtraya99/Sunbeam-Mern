
const db = require('../config/db');

// 1. Get all modules
const getAllModules = async (req, res) => {
    try {
        const sql = 'SELECT * FROM modules';
        const [rows] = await db.execute(sql);

        return res.status(200).json({
            success: true,
            data: rows
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};



const getModuleById = async (req, res) => {
    try {
        const sql = 'SELECT * FROM modules WHERE module_id = ?';
        const [rows] = await db.execute(sql, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Module not found"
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



const getModulesByCourse = async (req, res) => {
    try {
        const sql = 'SELECT * FROM modules WHERE course_id = ?';
        const [rows] = await db.execute(sql, [req.params.courseId]);

        return res.status(200).json({
            success: true,
            data: rows
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};



const createModule = async (req, res) => {
    try {
        const {
            course_id,
            module_name,
            description,
            planned_hours
        } = req.body;

        if (!course_id || !module_name || planned_hours === undefined) {
            return res.status(400).json({
                success: false,
                message: "Course ID, module name and planned hours are required"
            });
        }

        const sql = `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`;

        const [result] = await db.execute(sql, [
            course_id,
            module_name,
            description ?? null,
            planned_hours
        ]);

        return res.status(201).json({
            success: true,
            message: "Module created successfully",
            data: {
                module_id: result.insertId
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


// 5. Update module
const updateModule = async (req, res) => {
    try {
        const {
            module_name,
            description,
            planned_hours
        } = req.body;

        const sql = `UPDATE modules
        SET module_name = ?, description = ?, planned_hours = ?
        WHERE module_id = ?`;

        const [result] = await db.execute(sql, [
            module_name,
            description ?? null,
            planned_hours,
            req.params.id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Module not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Module updated successfully"
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const updateModuleStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Status is required"
            });
        }

        const sql = 'UPDATE modules SET status = ? WHERE module_id = ?';

        const [result] = await db.execute(sql, [
            status,
            req.params.id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Module not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Module status updated successfully"
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const deleteModule = async (req, res) => {
    try {
        const sql = 'DELETE FROM modules WHERE module_id = ?';

        const [result] = await db.execute(sql, [req.params.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Module not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Module deleted successfully"
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};
