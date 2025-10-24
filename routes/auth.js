const express = require('express');
const {
  register,
  login,
  getMe,
  createUser
} = require('../controllers/authController');

const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/createUser', createUser);

router.post('/login', login);
router.get('/me', protect, getMe);

module.exports = router;