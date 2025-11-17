const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ success:false, message:'Authorization header missing' });

  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ success:false, message:'Token missing' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id).select('-passwordHash');
    if (!user) return res.status(401).json({ success:false, message:'User not found' });
    req.user = { id: user._id.toString(), role: user.role, teacherId: user.teacherId };
    next();
  } catch (err) {
    return res.status(401).json({ success:false, message:'Invalid or expired token' });
  }
};

module.exports = authMiddleware;
