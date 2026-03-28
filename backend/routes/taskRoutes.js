const express = require('express');
const {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
} = require('../controllers/taskController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, authorize('Admin', 'Manager', 'Housekeeping', 'Receptionist'), getTasks)
  .post(protect, authorize('Admin', 'Manager', 'Receptionist'), createTask);

router.put('/:id/status', protect, authorize('Admin', 'Manager', 'Housekeeping', 'Receptionist'), updateTaskStatus);
router.delete('/:id', protect, authorize('Admin', 'Manager'), deleteTask);

module.exports = router;

