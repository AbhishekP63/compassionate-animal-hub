const mongoose = require('mongoose');

const volunteerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true
  },
  skills: {
    type: [String],
    default: []
  },
  availability: {
    type: String,
    required: true
  },
  interests: {
    type: [String],
    enum: ['Animal Care', 'Fundraising', 'Event Organization', 'Transport', 'Foster Care', 'Administrative'],
    default: []
  },
  message: {
    type: String
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Pending'],
    default: 'Pending'
  },
  joinedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Volunteer', volunteerSchema);
