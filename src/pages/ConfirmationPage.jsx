import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaCheckCircle, FaCalendarAlt, FaClock, FaMapMarkerAlt, FaDownload, FaCalendarPlus, FaEye } from 'react-icons/fa';

const ConfirmationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { appointmentId, doctor, name, email, phone, date, time, visitType } = location.state || {};

  if (!appointmentId || !doctor) {
    navigate('/');
    return null;
  }

  const handleDownloadReceipt = () => {
    alert('Receipt download functionality would be implemented here');
  };

  const handleAddToCalendar = () => {
    alert('Add to calendar functionality would be implemented here');
  };

  return (
    <div className="bg-[#F7FAFC] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Message */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
              <FaCheckCircle className="text-6xl text-green-500" />
            </div>
          </div>

          {/* Success Title */}
          <h1 className="text-4xl font-bold text-[#1F2937] mb-4">
            Appointment Booked Successfully!
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your appointment has been confirmed. You will receive a confirmation email shortly.
          </p>

          {/* Appointment ID */}
          <div className="bg-[#F7FAFC] rounded-lg p-4 mb-8 inline-block">
            <p className="text-sm text-gray-500 mb-1">Appointment ID</p>
            <p className="text-2xl font-bold text-[#10B981]">{appointmentId}</p>
          </div>

          {/* Appointment Details Card */}
          <div className="bg-gradient-to-r from-[#10B981] to-[#3BC3A3] rounded-xl p-8 text-white mb-8">
            <h2 className="text-2xl font-bold mb-6">Appointment Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {/* Doctor Info */}
              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-white"
                  />
                  <div>
                    <p className="font-bold text-lg">{doctor.name}</p>
                    <p className="text-sm text-green-100">{doctor.specialty}</p>
                  </div>
                </div>
              </div>

              {/* Patient Info */}
              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <p className="text-sm text-green-100 mb-1">Patient Name</p>
                <p className="font-semibold text-lg mb-2">{name}</p>
                <p className="text-sm text-green-100">{email}</p>
                <p className="text-sm text-green-100">{phone}</p>
              </div>

              {/* Date & Time */}
              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <FaCalendarAlt className="text-2xl" />
                  <div>
                    <p className="text-sm text-green-100">Date</p>
                    <p className="font-semibold">
                      {new Date(date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <FaClock className="text-2xl" />
                  <div>
                    <p className="text-sm text-green-100">Time</p>
                    <p className="font-semibold">{time}</p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="md:col-span-2 bg-white bg-opacity-20 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <FaMapMarkerAlt className="text-2xl mt-1" />
                  <div>
                    <p className="text-sm text-green-100 mb-1">Location</p>
                    <p className="font-semibold">{doctor.hospital}</p>
                    <p className="text-sm text-green-100 mt-1">
                      Visit Type: {visitType === 'in-person' ? 'In-Person Visit' : 'Video Consultation'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <button
              onClick={handleAddToCalendar}
              className="px-6 py-4 bg-white border-2 border-[#10B981] text-[#10B981] rounded-lg hover:bg-[#F7FAFC] transition font-semibold flex items-center justify-center space-x-2"
            >
              <FaCalendarPlus />
              <span>Add to Calendar</span>
            </button>
            <button
              onClick={handleDownloadReceipt}
              className="px-6 py-4 bg-white border-2 border-[#10B981] text-[#10B981] rounded-lg hover:bg-[#F7FAFC] transition font-semibold flex items-center justify-center space-x-2"
            >
              <FaDownload />
              <span>Download Receipt</span>
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-4 bg-[#10B981] text-white rounded-lg hover:bg-[#059669] transition font-semibold flex items-center justify-center space-x-2"
            >
              <FaEye />
              <span>View Appointments</span>
            </button>
          </div>

          {/* Important Information */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded text-left">
            <h3 className="font-bold text-[#1F2937] mb-2">Important Information</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Please arrive 15 minutes before your scheduled appointment</li>
              <li>• Bring a valid ID and your insurance card (if applicable)</li>
              <li>• You will receive a reminder notification 24 hours before your appointment</li>
              <li>• If you need to reschedule, please do so at least 24 hours in advance</li>
              {visitType === 'video' && (
                <li>• You will receive a video consultation link via email before your appointment</li>
              )}
            </ul>
          </div>

          {/* Navigation Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-gray-100 text-[#1F2937] rounded-lg hover:bg-gray-200 transition font-medium"
            >
              Back to Home
            </button>
            <button
              onClick={() => navigate('/doctors')}
              className="px-6 py-3 bg-[#3BC3A3] text-white rounded-lg hover:bg-[#2da885] transition font-medium"
            >
              Book Another Appointment
            </button>
          </div>
        </div>

        {/* Need Help Section */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-2">Need help with your appointment?</p>
          <button
            onClick={() => navigate('/contact')}
            className="text-[#10B981] hover:underline font-medium"
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPage;

