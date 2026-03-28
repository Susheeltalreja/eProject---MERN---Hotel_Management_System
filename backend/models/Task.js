const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  assignedTo: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
  },
  roomId: {
    type: mongoose.Schema.ObjectId,
    ref: 'Room',
  },
  taskType: {
    type: String,
    enum: ['Cleaning', 'Maintenance', 'Room Service', 'Other'],
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  completedAt: {
    type: Date,
  }
});

module.exports = mongoose.model('Task', taskSchema);
