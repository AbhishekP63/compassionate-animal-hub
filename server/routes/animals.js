const express = require('express');
const router = express.Router();
const {
  getAllAnimals,
  getAnimalById,
  createAnimal,
  updateAnimal,
  deleteAnimal
} = require('../controllers/animalController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.route('/')
  .get(getAllAnimals)
  .post(protect, adminOnly, createAnimal);

router.route('/:id')
  .get(getAnimalById)
  .put(protect, adminOnly, updateAnimal)
  .delete(protect, adminOnly, deleteAnimal);

module.exports = router;
