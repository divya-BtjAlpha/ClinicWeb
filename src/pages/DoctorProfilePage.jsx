import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doctorsData } from '../data/doctorsData';
import { FaStar, FaBriefcase, FaMapMarkerAlt, FaGraduationCap, FaLanguage, FaPhone, FaEnvelope } from 'react-icons/fa';

const DoctorProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctorsData.find(doc => doc.id === parseInt(id));

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1F2937] mb-4">Doctor Not Found</h2>
          <button
            onClick={() => navigate('/doctors')}
            className="px-6 py-3 bg-[#10B981] text-white rounded-lg hover:bg-[#059669] transition"
          >
            Back to Doctors
          </button>
        </div>
      </div>
    );
  }

  const handleBookAppointment = () => {
    if (selectedDate && selectedTime) {
      navigate(`/booking/${doctor.id}`, { state: { selectedDate, selectedTime } });
    } else {
      alert('Please select both date and time');
    }
  };

  const reviews = [
    {
      id: 1,
      name: 'John Smith',
      rating: 5,
      comment: 'Excellent doctor! Very professional and caring. Highly recommended.',
      date: '2026-02-15'
    },
    {
      id: 2,
      name: 'Mary Johnson',
      rating: 5,
      comment: 'Great experience. The doctor explained everything clearly and answered all my questions.',
      date: '2026-02-10'
    },
    {
      id: 3,
      name: 'Robert Williams',
      rating: 4,
      comment: 'Very knowledgeable and friendly. Wait time was a bit long but worth it.',
      date: '2026-01-28'
    }
  ];

  return (
    <div className="bg-[#F7FAFC] min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('/doctors')}
            className="text-white hover:underline mb-4"
          >
            ← Back to Doctors
          </button>
          <h1 className="text-4xl font-bold">Doctor Profile</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Profile Card */}
          <div className="lg:col-span-2 space-y-6">
            {/* Doctor Info Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6 mb-6">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-[#10B981]"
                />
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-[#1F2937] mb-2">{doctor.name}</h2>
                  <p className="text-xl text-[#10B981] font-medium mb-3">{doctor.specialty}</p>
                  <div className="flex items-center space-x-1 mb-3">
                    <FaStar className="text-yellow-400 text-xl" />
                    <span className="text-lg font-semibold text-[#1F2937]">{doctor.rating}</span>
                    <span className="text-gray-500">({doctor.reviews} reviews)</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600">
                      <FaBriefcase className="mr-2 text-[#3BC3A3]" />
                      <span>{doctor.experience} years of experience</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <FaMapMarkerAlt className="mr-2 text-[#3BC3A3]" />
                      <span>{doctor.hospital}</span>
                    </div>
                  </div>
                </div>
                <div className="text-center bg-[#F7FAFC] p-4 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Consultation Fee</p>
                  <p className="text-3xl font-bold text-[#10B981]">${doctor.fee}</p>
                </div>
              </div>

              {/* About Section */}
              <div className="border-t pt-6">
                <h3 className="text-xl font-bold text-[#1F2937] mb-3">About</h3>
                <p className="text-gray-600 leading-relaxed">{doctor.about}</p>
              </div>

              {/* Education & Languages */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6 mt-6">
                <div>
                  <div className="flex items-center mb-2">
                    <FaGraduationCap className="text-[#10B981] mr-2 text-xl" />
                    <h4 className="font-semibold text-[#1F2937]">Education</h4>
                  </div>
                  <p className="text-gray-600">{doctor.education}</p>
                </div>
                <div>
                  <div className="flex items-center mb-2">
                    <FaLanguage className="text-[#10B981] mr-2 text-xl" />
                    <h4 className="font-semibold text-[#1F2937]">Languages</h4>
                  </div>
                  <p className="text-gray-600">{doctor.languages.join(', ')}</p>
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
              <h3 className="text-2xl font-bold text-[#1F2937] mb-6">Patient Reviews</h3>
              <div className="space-y-4">
                {reviews.map(review => (
                  <div key={review.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-semibold text-[#1F2937]">{review.name}</p>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">{review.date}</span>
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-20">
              <h3 className="text-2xl font-bold text-[#1F2937] mb-6">Book Appointment</h3>

              {/* Date Selection */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                  Select Date
                </label>
                <select
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setSelectedTime('');
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                >
                  <option value="">Choose a date</option>
                  {Object.keys(doctor.availableSlots).map(date => (
                    <option key={date} value={date}>
                      {new Date(date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </option>
                  ))}
                </select>
              </div>

              {/* Time Slots */}
              {selectedDate && (
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                    Available Time Slots
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {doctor.availableSlots[selectedDate].map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-4 py-2 rounded-lg border-2 transition ${
                          selectedTime === time
                            ? 'border-[#10B981] bg-[#10B981] text-white'
                            : 'border-gray-300 hover:border-[#10B981]'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Visit Type */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                  Visit Type
                </label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-3 cursor-pointer p-3 border-2 border-gray-300 rounded-lg hover:border-[#10B981] transition">
                    <input type="radio" name="visitType" defaultChecked className="text-[#10B981]" />
                    <span className="text-[#1F2937]">In-Person Visit</span>
                  </label>
                  <label className="flex items-center space-x-3 cursor-pointer p-3 border-2 border-gray-300 rounded-lg hover:border-[#10B981] transition">
                    <input type="radio" name="visitType" className="text-[#10B981]" />
                    <span className="text-[#1F2937]">Video Consultation</span>
                  </label>
                </div>
              </div>

              {/* Booking Summary */}
              <div className="bg-[#F7FAFC] rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-[#1F2937] mb-2">Booking Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Consultation Fee:</span>
                    <span className="font-semibold">${doctor.fee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service Fee:</span>
                    <span className="font-semibold">$10</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-bold text-base">
                    <span>Total:</span>
                    <span className="text-[#10B981]">${doctor.fee + 10}</span>
                  </div>
                </div>
              </div>

              {/* Book Button */}
              <button
                onClick={handleBookAppointment}
                disabled={!selectedDate || !selectedTime}
                className={`w-full py-3 rounded-lg font-semibold transition ${
                  selectedDate && selectedTime
                    ? 'bg-[#10B981] text-white hover:bg-[#059669]'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Confirm Appointment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfilePage;

