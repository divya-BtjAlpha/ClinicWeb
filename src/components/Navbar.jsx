import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaStethoscope, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b-2 border-[#10B981]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="p-2 bg-gradient-to-br from-[#10B981] to-[#3BC3A3] rounded-xl group-hover:scale-110 transition-transform duration-300">
              <FaStethoscope className="text-3xl text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#10B981] to-[#3BC3A3] bg-clip-text text-transparent">
                HealthCare
              </span>
              <p className="text-xs text-gray-500">Your Health Partner</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link 
              to="/doctors" 
              className="px-4 py-2 text-[#1F2937] hover:text-[#10B981] font-semibold transition rounded-lg hover:bg-green-50"
            >
              Find Doctors
            </Link>
            <Link 
              to="/services" 
              className="px-4 py-2 text-[#1F2937] hover:text-[#10B981] font-semibold transition rounded-lg hover:bg-green-50"
            >
              Services
            </Link>
            <Link 
              to="/ai-symptom-checker" 
              className="px-4 py-2 text-[#1F2937] hover:text-[#10B981] font-semibold transition rounded-lg hover:bg-green-50 flex items-center gap-1"
            >
              <span>AI Symptom Checker</span>
              <span className="text-xs bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white px-2 py-0.5 rounded-full">AI</span>
            </Link>
            <Link 
              to="/ai-health-risk" 
              className="px-4 py-2 text-[#1F2937] hover:text-[#10B981] font-semibold transition rounded-lg hover:bg-green-50 flex items-center gap-1"
            >
              <span>Health Risk</span>
              <span className="text-xs bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white px-2 py-0.5 rounded-full">NEW</span>
            </Link>
            <Link 
              to="/dashboard" 
              className="px-4 py-2 text-[#1F2937] hover:text-[#10B981] font-semibold transition rounded-lg hover:bg-green-50"
            >
              Appointments
            </Link>
            <Link 
              to="/contact" 
              className="px-4 py-2 text-[#1F2937] hover:text-[#10B981] font-semibold transition rounded-lg hover:bg-green-50"
            >
              Contact
            </Link>
            <button 
              onClick={() => navigate('/login')}
              className="ml-4 px-6 py-2.5 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white rounded-full hover:shadow-lg transition transform hover:scale-105 font-semibold"
            >
              Login / Sign Up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={toggleMenu} 
              className="p-2 text-[#10B981] hover:bg-green-50 rounded-lg transition"
            >
              {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <Link 
              to="/doctors" 
              className="block py-3 px-4 text-[#1F2937] hover:text-[#10B981] hover:bg-green-50 font-semibold rounded-lg transition"
              onClick={() => setIsOpen(false)}
            >
              Find Doctors
            </Link>
            <Link 
              to="/services" 
              className="block py-3 px-4 text-[#1F2937] hover:text-[#10B981] hover:bg-green-50 font-semibold rounded-lg transition"
              onClick={() => setIsOpen(false)}
            >
              Services
            </Link>
            <Link 
              to="/ai-symptom-checker" 
              className="block py-3 px-4 text-[#1F2937] hover:text-[#10B981] hover:bg-green-50 font-semibold rounded-lg transition"
              onClick={() => setIsOpen(false)}
            >
              <span className="flex items-center gap-2">
                AI Symptom Checker
                <span className="text-xs bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white px-2 py-0.5 rounded-full">AI</span>
              </span>
            </Link>
            <Link 
              to="/ai-health-risk" 
              className="block py-3 px-4 text-[#1F2937] hover:text-[#10B981] hover:bg-green-50 font-semibold rounded-lg transition"
              onClick={() => setIsOpen(false)}
            >
              <span className="flex items-center gap-2">
                Health Risk Calculator
                <span className="text-xs bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white px-2 py-0.5 rounded-full">NEW</span>
              </span>
            </Link>
            <Link 
              to="/dashboard" 
              className="block py-3 px-4 text-[#1F2937] hover:text-[#10B981] hover:bg-green-50 font-semibold rounded-lg transition"
              onClick={() => setIsOpen(false)}
            >
              Appointments
            </Link>
            <Link 
              to="/contact" 
              className="block py-3 px-4 text-[#1F2937] hover:text-[#10B981] hover:bg-green-50 font-semibold rounded-lg transition"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <button 
              onClick={() => {
                navigate('/login');
                setIsOpen(false);
              }}
              className="mt-3 w-full px-6 py-3 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white rounded-full hover:shadow-lg transition font-semibold"
            >
              Login / Sign Up
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

