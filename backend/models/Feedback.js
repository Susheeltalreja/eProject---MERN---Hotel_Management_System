const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  guestId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  reservationId: {
    type: mongoose.Schema.ObjectId,
    ref: 'Reservation',
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    required: true,
  },
  comments: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Feedback', feedbackSchema);
