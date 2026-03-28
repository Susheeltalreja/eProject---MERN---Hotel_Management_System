const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  reservationId: {
    type: mongoose.Schema.ObjectId,
    ref: 'Reservation',
    required: true,
  },
  baseRoomCharges: {
    type: Number,
    required: true,
  },
  additionalCharges: [{
    description: String,
    amount: Number,
    date: {
        type: Date,
        default: Date.now,
    }
  }],
  totalAmount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['Unpaid', 'Paid'],
    default: 'Unpaid',
  },
  issuedAt: {
    type: Date,
    default: Date.now,
  },
  paidAt: {
    type: Date,
  }
});

module.exports = mongoose.model('Bill', billSchema);
