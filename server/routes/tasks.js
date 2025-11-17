const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { taskValidator } = require('../middleware/validators');
const { createTask, getTasks, updateTask, deleteTask } = require('../controllers/taskController');

router.use(auth);

router.get('/', getTasks);
router.post('/', taskValidator, createTask);
router.put('/:id', taskValidator, updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
