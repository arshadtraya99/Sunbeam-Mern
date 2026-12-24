const express = require('express')
const {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
} = require('../controllers/module.controller');
const router = express.Router()

router.get('/', getAllModules);
router.get('/course/:courseId' , getModulesByCourse)
router.get('/:id' , getModuleById)
router.post('/createModule' , createModule)
router.put('/update/:id' , updateModule)
router.put('/status/:id' , updateModuleStatus)
router.delete('/delete/:id' , deleteModule)

module.exports = router;
