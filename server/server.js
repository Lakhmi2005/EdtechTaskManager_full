require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const errorHandler = require('./middleware/errorHandler');
const User = require('./models/User');

const app = express();
app.use(cors());
app.use(express.json());

// optional public endpoint to list teachers
app.get('/public/teachers', async (req, res) => {
  try {
    const teachers = await User.find({ role: 'teacher' }).select('_id email');
    res.json({ success: true, teachers });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch teachers' });
  }
});

// routes
app.use('/auth', authRoutes);
app.use('/tasks', taskRoutes);

// error handler (last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/edtech_task_manager').then(() => {
  app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
});
