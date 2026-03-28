const Bill = require('../models/Bill');
const Reservation = require('../models/Reservation');

// @desc    Get all bills
// @route   GET /api/bills
// @access  Private/Admin/Manager/Receptionist
const getBills = async (req, res, next) => {
  try {
    const bills = await Bill.find().populate('reservationId');
    res.status(200).json({ success: true, count: bills.length, data: bills });
  } catch (error) {
    next(error);
  }
};

// @desc    Get bill by ID
// @route   GET /api/bills/:id
// @access  Private
const getBill = async (req, res, next) => {
  try {
    const bill = await Bill.findById(req.params.id).populate('reservationId');
    if (!bill) {
      return res.status(404).json({ success: false, message: 'Bill not found' });
    }
    // TODO: Ensure guest can only view their own bill
    res.status(200).json({ success: true, data: bill });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new bill
// @route   POST /api/bills
// @access  Private/Receptionist/Manager
const createBill = async (req, res, next) => {
  try {
    const { reservationId, additionalCharges } = req.body;

    const reservation = await Reservation.findById(reservationId);
    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    let additionalTotal = 0;
    if (additionalCharges && additionalCharges.length > 0) {
        additionalTotal = additionalCharges.reduce((acc, charge) => acc + charge.amount, 0);
    }

    const totalAmount = reservation.totalPrice + additionalTotal;

    const bill = await Bill.create({
      reservationId,
      baseRoomCharges: reservation.totalPrice,
      additionalCharges: additionalCharges || [],
      totalAmount
    });

    res.status(201).json({ success: true, data: bill });
  } catch (error) {
    next(error);
  }
};

// @desc    Mark bill as paid
// @route   PUT /api/bills/:id/pay
// @access  Private/Receptionist/Manager
const payBill = async (req, res, next) => {
  try {
    const bill = await Bill.findById(req.params.id);

    if (!bill) {
      return res.status(404).json({ success: false, message: 'Bill not found' });
    }

    bill.status = 'Paid';
    bill.paidAt = Date.now();
    await bill.save();

    res.status(200).json({ success: true, data: bill });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBills,
  getBill,
  createBill,
  payBill,
};
