import React from 'react';
import { Link } from 'react-router-dom';
import { FaPaw, FaHeart, FaHandHoldingHeart, FaUsers } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Home = () => {
  const features = [
    {
      icon: FaPaw,
      title: 'Find Your Friend',
      description: 'Browse through our loving animals waiting for their forever home',
      color: 'text-primary-600'
    },
    {
      icon: FaHeart,
      title: 'Easy Adoption',
      description: 'Simple, transparent adoption process designed with care',
      color: 'text-red-500'
    },
    {
      icon: FaHandHoldingHeart,
      title: 'Support & Care',
      description: 'Ongoing support and resources for you and your new companion',
      color: 'text-secondary-600'
    },
    {
      icon: FaUsers,
      title: 'Join Our Community',
      description: 'Connect with fellow animal lovers and make a difference',
      color: 'text-amber-600'
    }
  ];

  const stats = [
    { number: '2,500+', label: 'Animals Rescued' },
    { number: '1,800+', label: 'Successful Adoptions' },
    { number: '500+', label: 'Active Volunteers' },
    { number: '50+', label: 'Partner Shelters' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-warm min-h-screen flex items-center relative overflow-hidden paw-pattern">
        <div className="absolute top-20 right-20 text-9xl opacity-5 animate-float">🐾</div>
        <div className="absolute bottom-40 left-10 text-7xl opacity-5 animate-float" style={{ animationDelay: '1s' }}>🦴</div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-heading text-6xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
                Every Pet Deserves a
                <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent"> Loving Home</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Join us in our mission to connect compassionate people with animals in need. 
                Transform a life today through adoption, volunteering, or support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/animals" className="btn-primary text-center">
                  Find Your Companion
                </Link>
                <Link to="/volunteer" className="btn-secondary text-center">
                  Become a Volunteer
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800"
                  alt="Happy rescued dog"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-8 left-8 text-white">
                  <p className="text-2xl font-heading font-bold">Meet Max</p>
                  <p className="text-sm opacity-90">Recently adopted, living his best life!</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 animate-float">
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary-600">98%</p>
                  <p className="text-sm text-gray-600 mt-1">Success Rate</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p className="font-heading text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </p>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 gradient-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-5xl font-bold text-gray-800 mb-4">
              How We Help
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our comprehensive approach to animal welfare and adoption
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className={`${feature.color} mb-4`}>
                  <feature.icon size={48} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-sunset text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">🐕</div>
          <div className="absolute bottom-10 right-10 text-9xl">🐈</div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-5xl font-bold mb-6">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Every action counts. Whether you adopt, volunteer, or donate, you're helping us 
              create a world where every animal has a loving home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/animals"
                className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
              >
                Browse Animals
              </Link>
              <Link
                to="/volunteer"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-primary-600 transition-colors"
              >
                Join Us Today
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
