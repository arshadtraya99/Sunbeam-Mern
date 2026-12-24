const express = require('express')
const router = express.Router()
const {getAllUsers , getUserById , getUserByEmail, updateUser, updateStatus, deleteUser, insertuser} = require('../controllers/user.controller')

// ------------------ User Routes-------------------------------
router.get('/' , getAllUsers);
router.get('/email' , getUserByEmail)
router.get('/:id' , getUserById)
router.put('/:id' , updateUser)
router.put('/:id/status' , updateStatus)
router.delete('/delete/:id' , deleteUser)
router.post('/insert' , insertuser);
module.exports = router;