import React, { useState } from 'react';
import { createVolunteer } from '../utils/api';
import { FaHandsHelping, FaHeart, FaUsers, FaTruck } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Volunteer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: '',
    availability: '',
    interests: [],
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const interestOptions = [
    { value: 'Animal Care', icon: FaHeart, color: 'text-red-500' },
    { value: 'Fundraising', icon: FaHandsHelping, color: 'text-green-500' },
    { value: 'Event Organization', icon: FaUsers, color: 'text-blue-500' },
    { value: 'Transport', icon: FaTruck, color: 'text-amber-500' },
    { value: 'Foster Care', icon: FaHeart, color: 'text-pink-500' },
    { value: 'Administrative', icon: FaUsers, color: 'text-purple-500' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleInterestToggle = (interest) => {
    const newInterests = formData.interests.includes(interest)
      ? formData.interests.filter(i => i !== interest)
      : [...formData.interests, interest];
    setFormData({ ...formData, interests: newInterests });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const submitData = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim())
      };
      await createVolunteer(submitData);
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting volunteer form:', error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen gradient-warm flex items-center justify-center py-12 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl text-center"
        >
          <div className="text-7xl mb-6">🙌</div>
          <h2 className="font-heading text-4xl font-bold text-gray-800 mb-4">
            Thank You for Volunteering!
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            We're thrilled to have you join our team! We'll be in touch soon with next steps 
            and volunteer opportunities that match your interests.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({
                name: '',
                email: '',
                phone: '',
                skills: '',
                availability: '',
                interests: [],
                message: ''
              });
            }}
            className="btn-primary"
          >
            Submit Another Application
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-warm py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-gray-800 mb-4">
            Join Our Volunteer Team
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Be the change you wish to see. Help us create a better world for animals in need.
          </p>
        </motion.div>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            {
              title: 'Make a Real Impact',
              description: 'Directly help animals find loving homes and receive proper care',
              icon: '🐾'
            },
            {
              title: 'Learn & Grow',
              description: 'Gain valuable experience in animal welfare and community service',
              icon: '📚'
            },
            {
              title: 'Join a Community',
              description: 'Connect with passionate animal lovers and make lasting friendships',
              icon: '🤝'
            }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg text-center"
            >
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="font-heading text-xl font-bold text-gray-800 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Volunteer Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
        >
          <h2 className="font-heading text-3xl font-bold text-gray-800 mb-8 text-center">
            Volunteer Application
          </h2>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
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
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
              />
            </div>

            {/* Skills */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Skills (comma-separated)
              </label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleInputChange}
                placeholder="e.g., Photography, Social Media, Dog Training"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
              />
            </div>

            {/* Availability */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Availability *</label>
              <select
                name="availability"
                value={formData.availability}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
              >
                <option value="">Select your availability</option>
                <option value="Weekdays">Weekdays</option>
                <option value="Weekends">Weekends</option>
                <option value="Both">Both Weekdays & Weekends</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>

            {/* Areas of Interest */}
            <div>
              <label className="block text-gray-700 font-medium mb-4">
                Areas of Interest (select all that apply)
              </label>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {interestOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleInterestToggle(option.value)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.interests.includes(option.value)
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <option.icon className={`text-3xl mb-2 ${option.color}`} />
                    <p className="font-medium text-gray-800">{option.value}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Tell us why you want to volunteer
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="5"
                placeholder="Share your motivation and what you hope to contribute..."
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Volunteer;
