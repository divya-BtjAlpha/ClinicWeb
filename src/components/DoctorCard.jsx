import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStar, FaBriefcase, FaMapMarkerAlt, FaAward, FaVideo } from 'react-icons/fa';

const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();

  return (
    <div className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Header with Gradient */}
      <div className="relative h-32 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] p-6">
        <div className="absolute -bottom-12 left-6">
          <div className="relative">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
            />
            {doctor.available && (
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 border-2 border-white rounded-full"></div>
            )}
          </div>
        </div>
        <div className="absolute top-4 right-4">
          <div className="flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
            <FaStar className="text-yellow-400" />
            <span className="text-sm font-bold text-[#1F2937]">{doctor.rating}</span>
          </div>
        </div>
      </div>

      <div className="pt-16 p-6">
        {/* Doctor Info */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-[#1F2937] mb-1 group-hover:text-[#10B981] transition">
            {doctor.name}
          </h3>
          <p className="text-[#10B981] font-semibold mb-2">{doctor.specialty}</p>
          <p className="text-sm text-gray-500">{doctor.reviews} reviews</p>
        </div>

        {/* Details */}
        <div className="space-y-3 mb-6">
          <div className="flex items-center text-gray-600 text-sm">
            <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center mr-3">
              <FaBriefcase className="text-[#10B981]" />
            </div>
            <span>{doctor.experience} years experience</span>
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center mr-3">
              <FaMapMarkerAlt className="text-[#3BC3A3]" />
            </div>
            <span className="line-clamp-1">{doctor.hospital}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500">Consultation Fee</p>
            <p className="text-2xl font-bold text-[#10B981]">${doctor.fee}</p>
          </div>
          <div className="flex items-center space-x-1">
            {doctor.available && (
              <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                Available
              </span>
            )}
            <FaVideo className="text-[#3BC3A3]" title="Video consultation available" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3 mt-6">
          <button
            onClick={() => navigate(`/doctor/${doctor.id}`)}
            className="flex-1 px-4 py-3 border-2 border-[#10B981] text-[#10B981] rounded-xl hover:bg-[#10B981] hover:text-white transition font-semibold"
          >
            View Profile
          </button>
          <button
            onClick={() => navigate(`/booking/${doctor.id}`)}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white rounded-xl hover:shadow-lg transition font-semibold"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;

