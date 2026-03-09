import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import DoctorCard from '../components/DoctorCard';
import { doctorsData } from '../data/doctorsData';
import { FaFilter, FaSearch } from 'react-icons/fa';

const DoctorsPage = () => {
  const location = useLocation();
  const searchParams = location.state || {};

  const [filters, setFilters] = useState({
    specialty: searchParams.specialty || '',
    location: searchParams.location || '',
    rating: '',
    fee: '',
    availableToday: false,
    search: ''
  });

  const [showFilters, setShowFilters] = useState(false);

  const specialties = [...new Set(doctorsData.map(doc => doc.specialty))];

  const filteredDoctors = doctorsData.filter(doctor => {
    if (filters.specialty && doctor.specialty !== filters.specialty) return false;
    if (filters.rating && doctor.rating < parseFloat(filters.rating)) return false;
    if (filters.fee === 'low' && doctor.fee > 130) return false;
    if (filters.fee === 'medium' && (doctor.fee < 130 || doctor.fee > 160)) return false;
    if (filters.fee === 'high' && doctor.fee < 160) return false;
    if (filters.availableToday && !doctor.available) return false;
    if (filters.search && !doctor.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        !doctor.specialty.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  const resetFilters = () => {
    setFilters({
      specialty: '',
      location: '',
      rating: '',
      fee: '',
      availableToday: false,
      search: ''
    });
  };

  return (
    <div className="bg-[#F7FAFC] min-h-screen">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-[#10B981] via-[#059669] to-[#3BC3A3] text-white py-16 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Doctor</h1>
          <p className="text-xl text-green-50">
            Browse through our qualified medical professionals and book your appointment
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-6 border-t-4 border-[#10B981]">
          <div className="flex items-center space-x-3">
            <FaSearch className="text-gray-400 text-xl" />
            <input
              type="text"
              placeholder="Search by doctor name or specialty..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="flex-1 outline-none text-lg"
            />
          </div>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="md:hidden mb-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-full px-4 py-3 bg-white rounded-lg shadow flex items-center justify-center space-x-2 font-medium text-[#10B981]"
          >
            <FaFilter />
            <span>{showFilters ? 'Hide Filters' : 'Show Filters'}</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className={`${showFilters ? 'block' : 'hidden'} md:block md:w-64 space-y-6`}>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-20 border-t-4 border-[#10B981]">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-[#1F2937] flex items-center">
                  <FaFilter className="mr-2 text-[#10B981]" />
                  Filters
                </h2>
                <button
                  onClick={resetFilters}
                  className="text-sm text-[#10B981] hover:underline font-semibold"
                >
                  Reset
                </button>
              </div>

              {/* Specialty Filter */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                  Specialty
                </label>
                <select
                  value={filters.specialty}
                  onChange={(e) => setFilters({ ...filters, specialty: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                >
                  <option value="">All Specialties</option>
                  {specialties.map((spec) => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                  Minimum Rating
                </label>
                <select
                  value={filters.rating}
                  onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                >
                  <option value="">Any Rating</option>
                  <option value="4.5">4.5+ Stars</option>
                  <option value="4.7">4.7+ Stars</option>
                  <option value="4.8">4.8+ Stars</option>
                </select>
              </div>

              {/* Fee Filter */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                  Consultation Fee
                </label>
                <select
                  value={filters.fee}
                  onChange={(e) => setFilters({ ...filters, fee: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                >
                  <option value="">Any Fee</option>
                  <option value="low">Under $130</option>
                  <option value="medium">$130 - $160</option>
                  <option value="high">Above $160</option>
                </select>
              </div>

              {/* Available Today Filter */}
              <div>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.availableToday}
                    onChange={(e) => setFilters({ ...filters, availableToday: e.target.checked })}
                    className="w-5 h-5 text-[#10B981] rounded focus:ring-2 focus:ring-[#10B981]"
                  />
                  <span className="text-sm font-medium text-[#1F2937]">
                    Available Today
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Doctors List */}
          <div className="flex-1">
            <div className="mb-4">
              <p className="text-lg text-[#1F2937]">
                Found <span className="font-bold text-[#10B981]">{filteredDoctors.length}</span> doctors
              </p>
            </div>

            {filteredDoctors.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredDoctors.map((doctor) => (
                  <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <p className="text-xl text-gray-500 mb-4">No doctors found matching your criteria</p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-3 bg-[#10B981] text-white rounded-lg hover:bg-[#059669] transition font-medium"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorsPage;

