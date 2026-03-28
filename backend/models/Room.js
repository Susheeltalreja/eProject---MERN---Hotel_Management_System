const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: [true, 'Please specify the room number'],
    unique: true,
  },
  type: {
    type: String,
    enum: ['Single', 'Double', 'Suite', 'Penthouse'],
    required: true,
  },
  capacity: {
    type: Number,
    required: true,
    default: 1,
  },
  pricePerNight: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['Available', 'Occupied', 'Cleaning', 'Maintenance'],
    default: 'Available',
  },
  amenities: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Room', roomSchema);
