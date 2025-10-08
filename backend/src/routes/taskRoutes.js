const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { authenticateToken } = require('../middleware/auth');
const { 
  validateRequest, 
  taskCreateSchema, 
  taskUpdateSchema 
} = require('../middleware/validation');

router.post('/', authenticateToken, validateRequest(taskCreateSchema), taskController.createTask);
router.get('/', authenticateToken, taskController.getTasks);
router.get('/:id', authenticateToken, taskController.getTaskById);
router.put('/:id', authenticateToken, validateRequest(taskUpdateSchema), taskController.updateTask);
router.delete('/:id', authenticateToken, taskController.deleteTask);

module.exports = router;
