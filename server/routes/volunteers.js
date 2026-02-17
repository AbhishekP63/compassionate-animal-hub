const express = require('express');
const router = express.Router();
const {
  createVolunteer,
  getAllVolunteers,
  updateVolunteerStatus
} = require('../controllers/volunteerController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, adminOnly, getAllVolunteers)
  .post(protect, createVolunteer);

router.route('/:id/status')
  .put(protect, adminOnly, updateVolunteerStatus);

module.exports = router;
