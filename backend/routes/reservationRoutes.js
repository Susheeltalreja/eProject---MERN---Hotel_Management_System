const express = require('express');
const {
  getReservations,
  getUserReservations,
  createReservation,
  updateReservationStatus
} = require('../controllers/reservationController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, authorize('Admin', 'Manager', 'Receptionist'), getReservations)
  .post(protect, createReservation);

router.get('/my', protect, getUserReservations);
router.put('/:id/status', protect, authorize('Admin', 'Manager', 'Receptionist'), updateReservationStatus);

module.exports = router;
