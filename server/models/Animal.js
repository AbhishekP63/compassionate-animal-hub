const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  species: {
    type: String,
    required: true,
    enum: ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other']
  },
  breed: {
    type: String,
    trim: true
  },
  age: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    enum: ['Male', 'Female'],
    required: true
  },
  size: {
    type: String,
    enum: ['Small', 'Medium', 'Large'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  healthStatus: {
    type: String,
    default: 'Healthy'
  },
  imageUrl: {
    type: String,
    default: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800'
  },
  status: {
    type: String,
    enum: ['Available', 'Adopted', 'In Foster', 'Medical Care'],
    default: 'Available'
  },
  rescueStory: {
    type: String
  },
  specialNeeds: {
    type: [String],
    default: []
  },
  adoptionFee: {
    type: Number,
    default: 0
  },
  location: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Animal', animalSchema);
