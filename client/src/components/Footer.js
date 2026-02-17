import React from 'react';
import { Link } from 'react-router-dom';
import { FaPaw, FaFacebook, FaTwitter, FaInstagram, FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gradient-earth text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FaPaw className="text-2xl" />
              <span className="font-heading text-xl font-bold">Compassionate Hub</span>
            </div>
            <p className="text-sm text-white/80">
              Connecting loving homes with animals in need. Every adoption saves a life.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/animals" className="text-white/80 hover:text-white transition-colors">
                  Find a Friend
                </Link>
              </li>
              <li>
                <Link to="/volunteer" className="text-white/80 hover:text-white transition-colors">
                  Volunteer
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white/80 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>Email: info@compassionatehub.org</li>
              <li>Phone: (555) 123-4567</li>
              <li>Address: 123 Kindness St, Care City</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-heading text-lg font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-white/80 hover:text-white transition-colors transform hover:scale-110">
                <FaFacebook size={24} />
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors transform hover:scale-110">
                <FaTwitter size={24} />
              </a>
              <a href="#" className="text-white/80 hover:text-white transition-colors transform hover:scale-110">
                <FaInstagram size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/80">
          <p className="flex items-center justify-center gap-2">
            Made with <FaHeart className="text-red-400" /> for animals in need
          </p>
          <p className="mt-2">© 2024 Compassionate Animal Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
