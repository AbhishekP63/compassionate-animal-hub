import React from 'react';
import { FaHeart, FaUsers, FaPaw, FaAward } from 'react-icons/fa';
import { motion } from 'framer-motion';

const About = () => {
  const values = [
    {
      icon: FaHeart,
      title: 'Compassion First',
      description: 'Every decision we make prioritizes the wellbeing and dignity of animals in our care.',
      color: 'text-red-500'
    },
    {
      icon: FaUsers,
      title: 'Community Driven',
      description: 'We believe in the power of community to create lasting change for animals.',
      color: 'text-blue-500'
    },
    {
      icon: FaPaw,
      title: 'Second Chances',
      description: 'Every animal deserves a chance at happiness, regardless of their past.',
      color: 'text-amber-500'
    },
    {
      icon: FaAward,
      title: 'Excellence in Care',
      description: 'We maintain the highest standards in animal welfare and adoption practices.',
      color: 'text-green-500'
    }
  ];

  const team = [
    {
      name: 'Dr. Sarah Martinez',
      role: 'Founder & Veterinarian',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      bio: '15+ years of veterinary experience'
    },
    {
      name: 'Michael Chen',
      role: 'Operations Director',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      bio: 'Animal welfare advocate since 2010'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Adoption Coordinator',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
      bio: 'Matched 500+ families with pets'
    },
    {
      name: 'James Wilson',
      role: 'Volunteer Manager',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      bio: 'Building compassionate communities'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-warm py-20 relative overflow-hidden">
        <div className="absolute top-10 right-10 text-9xl opacity-5">❤️</div>
        <div className="absolute bottom-10 left-10 text-9xl opacity-5">🐕</div>
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              Our Mission: A Home for Every Heart
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Founded in 2015, Compassionate Animal Hub has been dedicated to rescuing, 
              rehabilitating, and rehoming animals in need. We believe that every animal 
              deserves love, care, and a family to call their own.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  It all started with a simple act of kindness. Our founder, Dr. Sarah Martinez, 
                  rescued a severely injured stray dog and nursed it back to health. That 
                  experience opened her eyes to the countless animals suffering on the streets.
                </p>
                <p>
                  What began as a one-person mission has grown into a thriving organization with 
                  over 500 volunteers, multiple shelter facilities, and partnerships with 
                  veterinary clinics across the region.
                </p>
                <p>
                  Today, we've helped over 2,500 animals find their forever homes, provided 
                  medical care to thousands more, and built a community of compassionate 
                  individuals committed to animal welfare.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400"
                alt="Rescued animals"
                className="rounded-2xl shadow-lg h-64 w-full object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=400"
                alt="Happy adoption"
                className="rounded-2xl shadow-lg h-64 w-full object-cover mt-8"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 gradient-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg text-center hover:shadow-2xl transition-shadow"
              >
                <value.icon className={`text-5xl mx-auto mb-4 ${value.color}`} />
                <h3 className="font-heading text-xl font-bold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Dedicated individuals working tirelessly for animal welfare
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="relative mb-4 overflow-hidden rounded-2xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="font-heading text-xl font-bold text-gray-800 mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 gradient-sunset text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              Together, We're Saving Lives
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
              Join our mission to create a world where every animal has a loving home. 
              Your support makes all the difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/animals"
                className="bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors inline-block"
              >
                Adopt an Animal
              </a>
              <a
                href="/volunteer"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-primary-600 transition-colors inline-block"
              >
                Volunteer Today
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
