const db = require('../config/db');

// 1. Get all courses
const getAllCourses = async (req, res) => {
    try {
        const sql = 'SELECT * FROM courses';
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

// 2. Get course by ID
const getCourseById = async (req, res) => {
    try {
        const sql = 'SELECT * FROM courses WHERE course_id = ?';
        const [rows] = await db.execute(sql, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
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

// 3. Create course
const createCourse = async (req, res) => {
    try {
        const {
            course_name,
            description,
            start_date,
            end_date,
            total_planned_hours,
            status
        } = req.body;

        if (!course_name || !start_date || !end_date) {
            return res.status(400).json({
                success: false,
                message: "Course name, start date and end date are required"
            });
        }

        const sql = `INSERT INTO courses
        (course_name, description, start_date, end_date, total_planned_hours, status)
        VALUES (?, ?, ?, ?, ?, ?)`;

        const [result] = await db.execute(sql, [
            course_name,
            description ?? null,
            start_date,
            end_date,
            total_planned_hours ?? null,
            status ?? null
        ]);

        return res.status(201).json({
            success: true,
            message: "Course created successfully",
            data: {
                course_id: result.insertId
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

// 4. Update course
const updateCourse = async (req, res) => {
    try {
        const {
            course_name,
            description,
            start_date,
            end_date,
            total_planned_hours
        } = req.body;

        if (!course_name || !start_date || !end_date) {
            return res.status(400).json({
                success: false,
                message: "Course name, start date and end date are required"
            });
        }

        const sql = `UPDATE courses
        SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ?
        WHERE course_id = ?`;

        const [result] = await db.execute(sql, [
            course_name,
            description ?? null,
            start_date,
            end_date,
            total_planned_hours ?? null,
            req.params.id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course updated successfully"
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// 5. Update course status
const updateCourseStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Status is required"
            });
        }

        const sql = 'UPDATE courses SET status = ? WHERE course_id = ?';

        const [result] = await db.execute(sql, [
            status,
            req.params.id
        ]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course status updated successfully"
        });

    } catch (err) {
        console.log(err);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// 6. Delete course
const deleteCourse = async (req, res) => {
    try {
        const sql = 'DELETE FROM courses WHERE course_id = ?';

        const [result] = await db.execute(sql, [req.params.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Course deleted successfully"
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
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse
};
