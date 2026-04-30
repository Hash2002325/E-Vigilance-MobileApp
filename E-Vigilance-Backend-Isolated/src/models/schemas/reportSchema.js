const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  evidencePath: {
    type: String,
    default: null
  },
  vehicleType: {
    type: String,
    required: true
  },
  vehicleNumber: {
    type: String,
    required: true
  },
  vehicleModel: {
    type: String,
    default: null
  },
  dateTime: {
    type: Date,
    required: true
  },
  issueType: {
    type: String,
    required: true
  },
  location: {
    type: String,
    default: null
  },
  latitude: {
    type: Number,
    default: null
  },
  longitude: {
    type: Number,
    default: null
  },
  additionalDetails: {
    type: String,
    default: null
  },
  status: {
    type: String,
    enum: ['In Progress', 'Completed', 'Rejected'],
    default: 'In Progress'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Report', reportSchema);