require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/edtech_task_manager';

(async function() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected for seeding');

  await User.deleteMany({});

  const salt = 10;
  const teacherPass = await bcrypt.hash('teacher123', salt);
  const teacher = new User({ email: 'teacher@example.com', passwordHash: teacherPass, role: 'teacher' });
  await teacher.save();

  const studentPass = await bcrypt.hash('student123', salt);
  const student = new User({ email: 'student@example.com', passwordHash: studentPass, role: 'student', teacherId: teacher._id });
  await student.save();

  console.log('Seeded: teacher@example.com / teacher123  and  student@example.com / student123');
  process.exit(0);
})();
