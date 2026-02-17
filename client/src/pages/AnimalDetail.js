import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAnimalById, createAdoptionRequest } from '../utils/api';
import { FaMapMarkerAlt, FaHeart, FaArrowLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';

const AnimalDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [animal, setAnimal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    applicantName: '',
    email: '',
    phone: '',
    address: '',
    occupation: '',
    housingType: 'House',
    hasOtherPets: false,
    otherPetsDetails: '',
    experience: '',
    reason: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    fetchAnimal();
  }, [id]);

  const fetchAnimal = async () => {
    try {
      const response = await getAnimalById(id);
      setAnimal(response.data.data);
    } catch (error) {
      console.error('Error fetching animal:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createAdoptionRequest({ ...formData, animalId: id });
      setSubmitted(true);
      setTimeout(() => {
        navigate('/animals');
      }, 3000);
    } catch (error) {
      console.error('Error submitting adoption request:', error);
      alert('Failed to submit adoption request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!animal) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl text-gray-600">Animal not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-warm py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/animals')}
          className="flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-8 transition-colors"
        >
          <FaArrowLeft />
          Back to Animals
        </button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={animal.imageUrl}
                alt={animal.name}
                className="w-full h-[600px] object-cover"
              />
            </div>
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h1 className="font-heading text-5xl font-bold text-gray-800 mb-2">
                {animal.name}
              </h1>
              <p className="text-xl text-gray-600">{animal.breed || animal.species}</p>
            </div>

            <div className="flex items-center gap-2 text-gray-600">
              <FaMapMarkerAlt className="text-primary-500" />
              {animal.location}
            </div>

            <div className="flex gap-3 flex-wrap">
              <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-medium">
                {animal.age}
              </span>
              <span className="px-4 py-2 bg-secondary-100 text-secondary-700 rounded-full font-medium">
                {animal.gender}
              </span>
              <span className="px-4 py-2 bg-amber-100 text-amber-700 rounded-full font-medium">
                {animal.size}
              </span>
              <span className={`px-4 py-2 rounded-full font-medium ${
                animal.status === 'Available' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
              }`}>
                {animal.status}
              </span>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="font-heading text-2xl font-bold text-gray-800 mb-4">About Me</h2>
              <p className="text-gray-600 leading-relaxed">{animal.description}</p>
            </div>

            {animal.rescueStory && (
              <div className="bg-primary-50 rounded-2xl p-6">
                <h2 className="font-heading text-2xl font-bold text-gray-800 mb-4">My Story</h2>
                <p className="text-gray-600 leading-relaxed">{animal.rescueStory}</p>
              </div>
            )}

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="font-heading text-2xl font-bold text-gray-800 mb-4">Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Health Status:</span>
                  <span className="font-semibold text-gray-800">{animal.healthStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Adoption Fee:</span>
                  <span className="font-semibold text-gray-800">${animal.adoptionFee}</span>
                </div>
                {animal.specialNeeds && animal.specialNeeds.length > 0 && (
                  <div>
                    <span className="text-gray-600">Special Needs:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {animal.specialNeeds.map((need, index) => (
                        <span key={index} className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-sm">
                          {need}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {animal.status === 'Available' && !submitted && (
              <button
                onClick={() => setShowForm(!showForm)}
                className="w-full btn-primary flex items-center justify-center gap-2 text-lg"
              >
                <FaHeart />
                {showForm ? 'Hide Application Form' : 'Apply to Adopt'}
              </button>
            )}
          </motion.div>
        </div>

        {/* Adoption Form */}
        {showForm && !submitted && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 bg-white rounded-3xl shadow-2xl p-8 max-w-4xl mx-auto"
          >
            <h2 className="font-heading text-3xl font-bold text-gray-800 mb-6 text-center">
              Adoption Application for {animal.name}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="applicantName"
                    value={formData.applicantName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Occupation *</label>
                  <input
                    type="text"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Housing Type *</label>
                <select
                  name="housingType"
                  value={formData.housingType}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                >
                  <option value="House">House</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Condo">Condo</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="hasOtherPets"
                    checked={formData.hasOtherPets}
                    onChange={handleInputChange}
                    className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <span className="text-gray-700 font-medium">I have other pets</span>
                </label>
              </div>

              {formData.hasOtherPets && (
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Tell us about your other pets
                  </label>
                  <textarea
                    name="otherPetsDetails"
                    value={formData.otherPetsDetails}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                  ></textarea>
                </div>
              )}

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Previous Pet Experience *
                </label>
                <textarea
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  placeholder="Tell us about your experience with pets..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                ></textarea>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Why do you want to adopt {animal.name}? *
                </label>
                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  placeholder="Share your reasons for wanting to adopt..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Submitting...' : 'Submit Application'}
              </button>
            </form>
          </motion.div>
        )}

        {/* Success Message */}
        {submitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-12 bg-secondary-50 border-2 border-secondary-500 rounded-3xl p-8 max-w-2xl mx-auto text-center"
          >
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="font-heading text-3xl font-bold text-gray-800 mb-3">
              Application Submitted Successfully!
            </h3>
            <p className="text-gray-600 text-lg">
              Thank you for your interest in adopting {animal.name}! We'll review your application 
              and get back to you within 2-3 business days.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AnimalDetail;
