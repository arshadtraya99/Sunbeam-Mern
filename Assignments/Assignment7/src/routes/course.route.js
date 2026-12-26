const express = require('express');
const {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse
} = require('../controllers/course.controller');
const router = express.Router();

router.get('/', getAllCourses);
router.get('/:id', getCourseById);
router.post('/createCourse', createCourse);
router.put('/update/:id', updateCourse);
router.put('/status/:id', updateCourseStatus);
router.delete('/delete/:id', deleteCourse);

module.exports = router;
