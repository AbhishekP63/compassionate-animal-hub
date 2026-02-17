const AdoptionRequest = require('../models/AdoptionRequest');

// Create adoption request
exports.createAdoptionRequest = async (req, res) => {
  try {
    const adoptionRequest = await AdoptionRequest.create(req.body);
    res.status(201).json({ success: true, data: adoptionRequest });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get all adoption requests
exports.getAllAdoptionRequests = async (req, res) => {
  try {
    const requests = await AdoptionRequest.find()
      .populate('animalId')
      .sort({ submittedAt: -1 });
    res.json({ success: true, data: requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single adoption request
exports.getAdoptionRequestById = async (req, res) => {
  try {
    const request = await AdoptionRequest.findById(req.params.id).populate('animalId');
    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }
    res.json({ success: true, data: request });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update adoption request status
exports.updateAdoptionStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const request = await AdoptionRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!request) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }
    res.json({ success: true, data: request });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
