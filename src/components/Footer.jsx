import React from 'react';
import { Link } from 'react-router-dom';
import { FaStethoscope, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#1F2937] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FaStethoscope className="text-3xl text-[#10B981]" />
              <span className="text-2xl font-bold">HealthCare</span>
            </div>
            <p className="text-gray-300 text-sm">
              Your trusted healthcare partner. Book appointments with top doctors and specialists easily.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-300 hover:text-[#10B981] transition">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#10B981] transition">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#10B981] transition">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-[#10B981] transition">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/doctors" className="text-gray-300 hover:text-[#10B981] transition text-sm">
                  Find Doctors
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-[#10B981] transition text-sm">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-300 hover:text-[#10B981] transition text-sm">
                  Appointments
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-[#10B981] transition text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>General Consultation</li>
              <li>Video Consultation</li>
              <li>Emergency Care</li>
              <li>Lab Tests</li>
              <li>Health Checkups</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-[#10B981] mt-1" />
                <span>123 Medical Center, Healthcare St, City 12345</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-[#10B981]" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-[#10B981]" />
                <span>support@healthcare.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-300">
          <p>&copy; {new Date().getFullYear()} HealthCare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

