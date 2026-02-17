const express = require('express');
const router = express.Router();
const {
  createAdoptionRequest,
  getAllAdoptionRequests,
  getAdoptionRequestById,
  updateAdoptionStatus
} = require('../controllers/adoptionController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, adminOnly, getAllAdoptionRequests)
  .post(protect, createAdoptionRequest);

router.route('/:id')
  .get(protect, getAdoptionRequestById);

router.route('/:id/status')
  .put(protect, adminOnly, updateAdoptionStatus);

module.exports = router;
