const express = require('express');
const {
  getBills,
  getBill,
  createBill,
  payBill
} = require('../controllers/billController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
  .get(protect, authorize('Admin', 'Manager', 'Receptionist'), getBills)
  .post(protect, authorize('Admin', 'Manager', 'Receptionist'), createBill);

router.route('/:id')
  .get(protect, getBill);

router.put('/:id/pay', protect, authorize('Admin', 'Manager', 'Receptionist'), payBill);

module.exports = router;
