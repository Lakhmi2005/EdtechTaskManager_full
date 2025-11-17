const express = require('express');
const router = express.Router();
const { signup, login } = require('../controllers/authController');
const { signupValidator, loginValidator } = require('../middleware/validators');
const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({ windowMs: 10*1000, max: 5, message: { success:false, message:'Too many login attempts' } });

router.post('/signup', signupValidator, signup);
router.post('/login', loginLimiter, loginValidator, login);

module.exports = router;
