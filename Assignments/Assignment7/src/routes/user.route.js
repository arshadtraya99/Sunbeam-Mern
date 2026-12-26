const express = require('express')
const router = express.Router()
const authenticate = require('../middleware/auth.middleware')
const {getAllUsers , getUserById , getUserByEmail, updateUser, updateStatus, deleteUser, insertuser} = require('../controllers/user.controller')

// ------------------ User Routes-------------------------------
router.post('/insert', insertuser); // public so new users can sign up
router.get('/', authenticate, getAllUsers);
router.get('/email', authenticate, getUserByEmail);
router.get('/:id', authenticate, getUserById);
router.put('/:id', authenticate, updateUser);
router.put('/:id/status', authenticate, updateStatus);
router.delete('/delete/:id', authenticate, deleteUser);
module.exports = router;