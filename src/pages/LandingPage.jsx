import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaUserMd, FaCalendarAlt, FaVideo, FaClock, FaShieldAlt, FaAward, FaHeart, FaStar, FaHospital, FaCalendarCheck, FaArrowRight, FaCheckCircle, FaPhoneAlt } from 'react-icons/fa';

// Typewriter Component
const TypewriterText = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const words = ['Appointment Easily', 'Expert Care Fast', 'Doctor Instantly', 'Visit Seamlessly'];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % words.length;
      const fullText = words[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed, words]);

  return (
    <span className="text-white">
      {text}
      <span className="animate-pulse">|</span>
    </span>
  );
};

const LandingPage = () => {
  const navigate = useNavigate();
  const [searchData, setSearchData] = useState({
    specialty: '',
    location: '',
    date: ''
  });

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/doctors', { state: searchData });
  };

  const specialties = [
    'Cardiologist',
    'Pediatrician',
    'Dermatologist',
    'Orthopedic',
    'Gynecologist',
    'Neurologist',
    'Psychiatrist',
    'General Physician'
  ];

  const features = [
    {
      icon: <FaUserMd className="text-4xl text-[#10B981]" />,
      title: 'Qualified Doctors',
      description: 'Access to highly qualified and experienced medical professionals'
    },
    {
      icon: <FaClock className="text-4xl text-[#10B981]" />,
      title: '24/7 Service',
      description: 'Round the clock medical support and emergency services'
    },
    {
      icon: <FaVideo className="text-4xl text-[#10B981]" />,
      title: 'Video Consultation',
      description: 'Consult with doctors from the comfort of your home'
    },
    {
      icon: <FaShieldAlt className="text-4xl text-[#10B981]" />,
      title: 'Secure & Private',
      description: 'Your health data is protected with top-level security'
    }
  ];

  return (
    <div className="bg-[#F7FAFC]">
      {/* HERO SECTION - EXACT MATCH TO IMAGE */}
      <section className="relative h-[600px] md:h-[700px] flex items-center overflow-hidden bg-gradient-to-br from-[#0D9488] via-[#10B981] to-[#34D399]">
        
        {/* Advanced Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Large Gradient Orbs */}
          <div className="absolute -top-48 -left-48 w-96 h-96 bg-gradient-to-br from-emerald-400/30 to-teal-400/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-48 -right-48 w-[600px] h-[600px] bg-gradient-to-br from-green-300/20 to-emerald-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
          
          {/* Animated Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="absolute inset-0" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M0 0h40v40H0V0zm40 40h40v40H40V40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}></div>
          </div>
        </div>

        {/* Floating Decorative Elements - Matching Image */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Top Right - Heart (Pink) */}
          <div className="absolute top-20 right-16 lg:right-32 animate-float">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-pink-400 to-pink-500 rounded-full flex items-center justify-center shadow-2xl">
              <FaHeart className="text-2xl md:text-3xl text-white" />
            </div>
          </div>
          
          {/* Bottom Right - Star (Yellow) */}
          <div className="absolute bottom-24 right-12 lg:right-24 animate-float" style={{animationDelay: '1s'}}>
            <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-full flex items-center justify-center shadow-2xl">
              <FaStar className="text-xl md:text-2xl text-white" />
            </div>
          </div>
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* LEFT COLUMN - Hero Content */}
            <div className="text-white space-y-6 md:space-y-8">
              
              {/* Premium Trust Badge */}
              <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md px-5 py-2.5 rounded-full border-2 border-white/30 shadow-xl">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-300 text-sm md:text-base" />
                  ))}
                </div>
                <span className="text-sm md:text-base font-bold">Rated 4.9/5</span>
                <div className="w-1.5 h-1.5 bg-white/60 rounded-full"></div>
                <span className="text-sm md:text-base font-semibold">50K+ Patients</span>
              </div>

              {/* Massive Heading - Matching Image */}
              <div className="space-y-3">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                  <span className="block text-white drop-shadow-lg">
                    Your Health
                  </span>
                  <span className="block text-yellow-200 drop-shadow-lg">
                    Our Priority
                  </span>
                </h1>
                
                {/* Typewriter with Icon */}
                <div className="inline-flex items-center gap-3 text-lg md:text-xl text-white font-bold bg-white/15 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 shadow-lg">
                  <FaHospital className="text-yellow-300 text-2xl" />
                  <div className="flex items-center gap-2">
                    <span>Book</span>
                    <TypewriterText />
                  </div>
                </div>
              </div>

              {/* Enhanced Description */}
              <p className="text-base md:text-lg text-white/95 leading-relaxed max-w-xl font-medium">
                Connect with <span className="font-bold text-yellow-200">500+ expert doctors</span> and book appointments instantly. 
                World-class healthcare, accessible 24/7 from anywhere. 🩺✨
              </p>

              {/* Premium CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() => navigate('/doctors')}
                  className="group relative px-8 py-4 bg-white text-[#10B981] font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden hover:scale-105"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-300 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></span>
                  <FaCalendarCheck className="relative z-10 text-xl group-hover:rotate-12 transition-transform" />
                  <span className="relative z-10">Book Appointment</span>
                  <FaArrowRight className="relative z-10 text-lg group-hover:translate-x-2 transition-transform" />
                </button>
                
                <button
                  onClick={() => navigate('/services')}
                  className="group px-8 py-4 bg-white/15 backdrop-blur-md text-white font-bold text-lg rounded-2xl border-2 border-white/40 hover:bg-white/25 hover:border-white/60 transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:scale-105"
                >
                  <FaVideo className="text-xl group-hover:scale-110 transition-transform" />
                  <span>View Services</span>
                </button>
              </div>

              {/* Stats Cards - Removed to match image */}
            </div>

            {/* RIGHT COLUMN - Clean White Card (Matching Image) */}
            <div className="hidden lg:block">
              <div className="relative">
                
                {/* Floating Heart - Top Right Corner */}
                <div className="absolute -top-6 -right-6 z-20">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-pink-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                    <FaHeart className="text-2xl text-white" />
                  </div>
                </div>

                {/* Main White Card */}
                <div className="relative bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                  
                  {/* Card Header */}
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b-2 border-gray-100">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#10B981] to-[#34D399] rounded-2xl flex items-center justify-center shadow-lg">
                      <FaUserMd className="text-white text-3xl" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-gray-900">Find Your Doctor</h3>
                      <p className="text-gray-600 font-semibold flex items-center gap-1">
                        Just 3 Simple Steps <span className="text-lg">✨</span>
                      </p>
                    </div>
                  </div>

                  {/* Steps */}
                  <div className="space-y-4">
                    
                    {/* Step 1 */}
                    <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#10B981] to-[#059669] text-white rounded-xl flex items-center justify-center font-black text-lg shadow-md flex-shrink-0">
                        1
                      </div>
                      <div>
                        <h4 className="font-black text-gray-900 mb-1 flex items-center gap-2">
                          Search Specialist
                          <FaCheckCircle className="text-[#10B981] text-sm" />
                        </h4>
                        <p className="text-sm text-gray-600 font-medium">
                          Browse 500+ qualified doctors across all medical specialities
                        </p>
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#10B981] to-[#059669] text-white rounded-xl flex items-center justify-center font-black text-lg shadow-md flex-shrink-0">
                        2
                      </div>
                      <div>
                        <h4 className="font-black text-gray-900 mb-1 flex items-center gap-2">
                          Choose Time Slot
                          <FaCheckCircle className="text-[#10B981] text-sm" />
                        </h4>
                        <p className="text-sm text-gray-600 font-medium">
                          Select your preferred date and time that fits your schedule
                        </p>
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex items-start gap-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl hover:shadow-md transition-all">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#10B981] to-[#059669] text-white rounded-xl flex items-center justify-center font-black text-lg shadow-md flex-shrink-0">
                        3
                      </div>
                      <div>
                        <h4 className="font-black text-gray-900 mb-1 flex items-center gap-2">
                          Confirm Booking
                          <FaCheckCircle className="text-[#10B981] text-sm" />
                        </h4>
                        <p className="text-sm text-gray-600 font-medium">
                          Get instant confirmation with appointment details
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Star - Bottom Right */}
                <div className="absolute -bottom-6 -right-6 z-20">
                  <div className="w-14 h-14 bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-full flex items-center justify-center shadow-2xl animate-pulse" style={{animationDelay: '0.5s'}}>
                    <FaStar className="text-xl text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 border-t-4 border-[#10B981]">
          <h2 className="text-2xl font-bold text-[#1F2937] mb-6 text-center">
            Find Your Perfect Doctor
          </h2>
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#1F2937] mb-2">
                Specialty
              </label>
              <select
                value={searchData.specialty}
                onChange={(e) => setSearchData({ ...searchData, specialty: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
              >
                <option value="">Select Specialty</option>
                {specialties.map((spec) => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1F2937] mb-2">
                Location
              </label>
              <input
                type="text"
                placeholder="Enter city or zip code"
                value={searchData.location}
                onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1F2937] mb-2">
                Date
              </label>
              <input
                type="date"
                value={searchData.date}
                onChange={(e) => setSearchData({ ...searchData, date: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
              />
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full px-6 py-3 bg-[#10B981] text-white rounded-lg hover:bg-[#059669] transition font-medium flex items-center justify-center space-x-2"
              >
                <FaSearch />
                <span>Search</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-green-100 text-[#10B981] rounded-full text-sm font-semibold mb-4">
            WHY CHOOSE US
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1F2937] mb-4">
            Experience Healthcare Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover why thousands of patients trust us with their healthcare journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              <div className="flex justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300">
                <div className="p-4 bg-gradient-to-br from-blue-100 to-teal-100 rounded-2xl">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#1F2937] mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Specialties Section */}
      <section className="bg-gradient-to-br from-blue-50 to-teal-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-white text-[#10B981] rounded-full text-sm font-semibold mb-4 shadow">
              SPECIALTIES
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1F2937] mb-4">
              Find Doctors by Specialty
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Access top medical professionals across multiple specializations
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {specialties.map((specialty, index) => (
              <button
                key={specialty}
                onClick={() => navigate('/doctors', { state: { specialty } })}
                className="group bg-white p-6 rounded-2xl hover:bg-gradient-to-br hover:from-[#10B981] hover:to-[#3BC3A3] hover:text-white transition-all duration-300 shadow-md hover:shadow-xl transform hover:-translate-y-1"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  <FaUserMd className="text-5xl mx-auto text-[#10B981] group-hover:text-white transition-colors" />
                </div>
                <p className="font-bold text-[#1F2937] group-hover:text-white transition-colors">
                  {specialty}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative bg-gradient-to-r from-[#10B981] via-[#059669] to-[#3BC3A3] text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Trusted by Thousands</h2>
            <p className="text-xl text-green-100">Join our growing community of satisfied patients</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center transform hover:scale-110 transition-transform duration-300">
              <div className="inline-block p-4 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
                <FaUserMd className="text-4xl" />
              </div>
              <p className="text-5xl font-bold mb-2">500+</p>
              <p className="text-xl text-green-50">Qualified Doctors</p>
            </div>
            <div className="text-center transform hover:scale-110 transition-transform duration-300">
              <div className="inline-block p-4 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
                <FaHeart className="text-4xl" />
              </div>
              <p className="text-5xl font-bold mb-2">50K+</p>
              <p className="text-xl text-green-50">Happy Patients</p>
            </div>
            <div className="text-center transform hover:scale-110 transition-transform duration-300">
              <div className="inline-block p-4 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
                <FaAward className="text-4xl" />
              </div>
              <p className="text-5xl font-bold mb-2">100+</p>
              <p className="text-xl text-green-50">Clinics</p>
            </div>
            <div className="text-center transform hover:scale-110 transition-transform duration-300">
              <div className="inline-block p-4 bg-white/20 backdrop-blur-sm rounded-2xl mb-4">
                <FaClock className="text-4xl" />
              </div>
              <p className="text-5xl font-bold mb-2">24/7</p>
              <p className="text-xl text-green-50">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-green-100 text-[#10B981] rounded-full text-sm font-semibold mb-4">
            TESTIMONIALS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1F2937] mb-4">
            What Our Patients Say
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">
                "Excellent service! The doctors are very professional and caring. Booking was so easy!"
              </p>
              <div className="flex items-center">
                <img
                  src={`https://randomuser.me/api/portraits/women/${item}.jpg`}
                  alt="Patient"
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <p className="font-bold text-[#1F2937]">Sarah Johnson</p>
                  <p className="text-sm text-gray-500">Verified Patient</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative bg-gradient-to-r from-[#10B981] to-[#3BC3A3] rounded-3xl p-12 md:p-16 text-center text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 text-green-50 max-w-2xl mx-auto">
              Book your appointment today and experience quality healthcare with our expert doctors
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/doctors')}
                className="px-8 py-4 bg-white text-[#10B981] rounded-full font-bold text-lg hover:shadow-2xl transition transform hover:scale-105"
              >
                Find a Doctor Now
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white hover:text-[#10B981] transition transform hover:scale-105"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;

