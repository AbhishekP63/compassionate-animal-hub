const Animal = require('../models/Animal');

// Get all animals
exports.getAllAnimals = async (req, res) => {
  try {
    const { species, status, size } = req.query;
    let filter = {};
    
    if (species) filter.species = species;
    if (status) filter.status = status;
    if (size) filter.size = size;

    const animals = await Animal.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: animals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single animal
exports.getAnimalById = async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);
    if (!animal) {
      return res.status(404).json({ success: false, message: 'Animal not found' });
    }
    res.json({ success: true, data: animal });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create new animal
exports.createAnimal = async (req, res) => {
  try {
    const animal = await Animal.create(req.body);
    res.status(201).json({ success: true, data: animal });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Update animal
exports.updateAnimal = async (req, res) => {
  try {
    const animal = await Animal.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!animal) {
      return res.status(404).json({ success: false, message: 'Animal not found' });
    }
    res.json({ success: true, data: animal });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete animal
exports.deleteAnimal = async (req, res) => {
  try {
    const animal = await Animal.findByIdAndDelete(req.params.id);
    if (!animal) {
      return res.status(404).json({ success: false, message: 'Animal not found' });
    }
    res.json({ success: true, message: 'Animal deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
