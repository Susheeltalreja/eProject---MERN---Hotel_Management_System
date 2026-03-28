const Room = require('../models/Room');
const Reservation = require('../models/Reservation');
const Bill = require('../models/Bill');
const User = require('../models/User');

// @desc    Get dashboard stats
// @route   GET /api/analytics/dashboard
// @access  Private/Admin/Manager
const getDashboardStats = async (req, res, next) => {
  try {
    // --- Rooms ---
    const totalRooms     = await Room.countDocuments();
    const occupiedRooms  = await Room.countDocuments({ status: 'Occupied' });
    const availableRooms = await Room.countDocuments({ status: 'Available' });
    const cleaningRooms  = await Room.countDocuments({ status: 'Cleaning' });

    // --- Reservations ---
    // Active = Confirmed + Checked-In (not yet checked out)
    const activeReservations = await Reservation.countDocuments({
      status: { $in: ['Confirmed', 'Checked-In'] }
    });
    const pendingReservations  = await Reservation.countDocuments({ status: 'Pending' });
    const totalReservations    = await Reservation.countDocuments({
      status: { $ne: 'Cancelled' }
    });

    // --- Revenue ---
    // Sum totalPrice of all non-cancelled reservations
    // (Bills may not always exist; using reservation totalPrice is more reliable)
    const revenueAgg = await Reservation.aggregate([
      { $match: { status: { $ne: 'Cancelled' } } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);
    const totalRevenue = revenueAgg.length > 0 ? revenueAgg[0].total : 0;

    // Also calculate revenue from paid bills (if any exist)
    const paidBills = await Bill.find({ status: 'Paid' });
    const paidBillsRevenue = paidBills.reduce((acc, b) => acc + b.totalAmount, 0);

    // Use whichever is higher (bills revenue includes additional charges)
    const finalRevenue = paidBillsRevenue > 0 ? paidBillsRevenue : totalRevenue;

    // --- Users ---
    const totalStaff  = await User.countDocuments({ role: { $in: ['Admin', 'Manager', 'Receptionist', 'Housekeeping'] } });
    const totalGuests = await User.countDocuments({ role: 'Guest' });

    res.status(200).json({
      success: true,
      data: {
        rooms: {
          total:     totalRooms,
          occupied:  occupiedRooms,
          available: availableRooms,
          cleaning:  cleaningRooms,
        },
        reservations: {
          pending: pendingReservations,
          active:  activeReservations,
          total:   totalReservations,
        },
        revenue: {
          total: finalRevenue,
        },
        users: {
          staff:  totalStaff,
          guests: totalGuests,
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
};

