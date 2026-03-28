const express = require('express');
const {
  getRooms,
  getRoom,
  createRoom,
  updateRoom,
  deleteRoom,
} = require('../controllers/roomController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .get(getRooms)
  .post(protect, authorize('Admin', 'Manager'), createRoom);

router.route('/:id')
  .get(getRoom)
  .put(protect, authorize('Admin', 'Manager', 'Receptionist', 'Housekeeping'), updateRoom)
  .delete(protect, authorize('Admin'), deleteRoom);

module.exports = router;
