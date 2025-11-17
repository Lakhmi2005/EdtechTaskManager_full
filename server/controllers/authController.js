const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signup = async (req, res, next) => {
  try {
    const { email, password, role, teacherId } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ success:false, message:'Email already registered' });

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);
    const user = new User({ email, passwordHash, role, teacherId: role === 'student' ? teacherId : undefined });
    await user.save();
    res.json({ success:true, message:'User created' });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ success:false, message:'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ success:false, message:'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    res.json({ success:true, token, user: { id: user._id, email: user.email, role: user.role, teacherId: user.teacherId }});
  } catch (err) {
    next(err);
  }
};

module.exports = { signup, login };
