const Reservation = require('../models/Reservation');
const Room = require('../models/Room');

// @desc    Get all reservations
// @route   GET /api/reservations
// @access  Private/Admin/Manager/Receptionist
const getReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find()
      .populate('guestId', 'name email phone')
      .populate('roomId', 'roomNumber type status pricePerNight');
    
    res.status(200).json({ success: true, count: reservations.length, data: reservations });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user reservations
// @route   GET /api/reservations/my
// @access  Private
const getUserReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({ guestId: req.user._id })
      .populate('roomId', 'roomNumber type');
    res.status(200).json({ success: true, data: reservations });
  } catch (error) {
    next(error);
  }
};

// @desc    Create reservation
// @route   POST /api/reservations
// @access  Private
const createReservation = async (req, res, next) => {
  try {
    const { roomId, checkInDate, checkOutDate, specialRequests } = req.body;

    const room = await Room.findById(roomId);
    if (!room) {
      return res.status(404).json({ success: false, message: 'Room not found' });
    }

    // Basic calculation for totalPrice
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * room.pricePerNight;

    const reservation = await Reservation.create({
      guestId: req.user._id,
      roomId,
      checkInDate,
      checkOutDate,
      totalPrice,
      specialRequests
    });

    res.status(201).json({ success: true, data: reservation });
  } catch (error) {
    next(error);
  }
};

// @desc    Update reservation status (Check-in/Check-out process)
// @route   PUT /api/reservations/:id/status
// @access  Private/Admin/Receptionist
const updateReservationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    reservation.status = status;
    await reservation.save();

    // Update Room status based on reservation
    const room = await Room.findById(reservation.roomId);
    if (status === 'Checked-In') {
        room.status = 'Occupied';
    } else if (status === 'Checked-Out') {
        room.status = 'Cleaning';
    }
    await room.save();

    res.status(200).json({ success: true, data: reservation });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getReservations,
  getUserReservations,
  createReservation,
  updateReservationStatus,
};
