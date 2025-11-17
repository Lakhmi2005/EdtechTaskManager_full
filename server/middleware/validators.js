const { body, validationResult } = require('express-validator');
const User = require('../models/User');

const signupValidator = [
  body('email').isEmail().withMessage('Invalid email'),
  body('password').isLength({ min: 6 }).withMessage('Password min length is 6'),
  body('role').isIn(['student','teacher']).withMessage('Role must be student or teacher'),
  body('teacherId').custom(async (val, { req }) => {
    if (req.body.role === 'student') {
      if (!val) throw new Error('teacherId is required for students');
      const teacher = await User.findById(val);
      if (!teacher || teacher.role !== 'teacher') throw new Error('teacherId must reference a valid teacher');
    }
    return true;
  }),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success:false, message: errors.array()[0].msg });
    next();
  }
];

const loginValidator = [
  body('email').isEmail(),
  body('password').exists(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success:false, message: errors.array()[0].msg });
    next();
  }
];

const taskValidator = [
  body('title').isString().notEmpty().withMessage('title required'),
  body('progress').optional().isIn(['not-started','in-progress','completed']).withMessage('Invalid progress'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success:false, message: errors.array()[0].msg });
    next();
  }
];

module.exports = { signupValidator, loginValidator, taskValidator };
