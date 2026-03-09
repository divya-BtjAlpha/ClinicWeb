import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { doctorsData } from '../data/doctorsData';
import { FaUser, FaPhone, FaEnvelope, FaCalendarAlt, FaClock, FaCreditCard, FaShieldAlt } from 'react-icons/fa';

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const doctor = doctorsData.find(doc => doc.id === parseInt(id));

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    symptoms: '',
    visitType: 'in-person',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCVV: '',
    date: location.state?.selectedDate || '',
    time: location.state?.selectedTime || ''
  });

  const [errors, setErrors] = useState({});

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

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.time) newErrors.time = 'Time is required';
    if (formData.paymentMethod === 'card') {
      if (!formData.cardNumber.trim()) newErrors.cardNumber = 'Card number is required';
      if (!formData.cardExpiry.trim()) newErrors.cardExpiry = 'Expiry date is required';
      if (!formData.cardCVV.trim()) newErrors.cardCVV = 'CVV is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Generate a random appointment ID
      const appointmentId = 'APT' + Math.random().toString(36).substr(2, 9).toUpperCase();
      navigate('/confirmation', {
        state: {
          appointmentId,
          doctor,
          ...formData
        }
      });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error for this field
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  return (
    <div className="bg-[#F7FAFC] min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(`/doctor/${doctor.id}`)}
            className="text-white hover:underline mb-4"
          >
            ← Back to Profile
          </button>
          <h1 className="text-4xl font-bold">Book Appointment</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Patient Information */}
              <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                <h2 className="text-2xl font-bold text-[#1F2937] mb-6 flex items-center">
                  <FaUser className="mr-3 text-[#10B981]" />
                  Patient Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent`}
                      placeholder="Enter your full name"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent`}
                      placeholder="+1 (555) 123-4567"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Symptoms / Notes
                    </label>
                    <textarea
                      name="symptoms"
                      value={formData.symptoms}
                      onChange={handleChange}
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent"
                      placeholder="Describe your symptoms or reason for visit..."
                    />
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                <h2 className="text-2xl font-bold text-[#1F2937] mb-6 flex items-center">
                  <FaCalendarAlt className="mr-3 text-[#10B981]" />
                  Appointment Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Select Date *
                    </label>
                    <select
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${errors.date ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent`}
                    >
                      <option value="">Choose a date</option>
                      {Object.keys(doctor.availableSlots).map(date => (
                        <option key={date} value={date}>
                          {new Date(date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </option>
                      ))}
                    </select>
                    {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                      Select Time *
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      disabled={!formData.date}
                      className={`w-full px-4 py-3 border ${errors.time ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent disabled:bg-gray-100`}
                    >
                      <option value="">Choose a time</option>
                      {formData.date && doctor.availableSlots[formData.date]?.map(time => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                    {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time}</p>}
                  </div>
                </div>

                {/* Visit Type */}
                <div>
                  <label className="block text-sm font-semibold text-[#1F2937] mb-3">
                    Visit Type *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <label className={`flex items-center space-x-3 cursor-pointer p-4 border-2 rounded-lg transition ${formData.visitType === 'in-person' ? 'border-[#10B981] bg-green-50' : 'border-gray-300 hover:border-[#10B981]'}`}>
                      <input
                        type="radio"
                        name="visitType"
                        value="in-person"
                        checked={formData.visitType === 'in-person'}
                        onChange={handleChange}
                        className="text-[#10B981]"
                      />
                      <span className="text-[#1F2937] font-medium">In-Person Visit</span>
                    </label>
                    <label className={`flex items-center space-x-3 cursor-pointer p-4 border-2 rounded-lg transition ${formData.visitType === 'video' ? 'border-[#10B981] bg-green-50' : 'border-gray-300 hover:border-[#10B981]'}`}>
                      <input
                        type="radio"
                        name="visitType"
                        value="video"
                        checked={formData.visitType === 'video'}
                        onChange={handleChange}
                        className="text-[#10B981]"
                      />
                      <span className="text-[#1F2937] font-medium">Video Consultation</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Payment Section */}
              <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
                <h2 className="text-2xl font-bold text-[#1F2937] mb-6 flex items-center">
                  <FaCreditCard className="mr-3 text-[#10B981]" />
                  Payment Method
                </h2>
                
                {/* Payment Method Selection */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                  <label className={`flex items-center space-x-3 cursor-pointer p-4 border-2 rounded-lg transition ${formData.paymentMethod === 'card' ? 'border-[#10B981] bg-green-50' : 'border-gray-300'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleChange}
                      className="text-[#10B981]"
                    />
                    <span className="text-[#1F2937] font-medium">Credit Card</span>
                  </label>
                  <label className={`flex items-center space-x-3 cursor-pointer p-4 border-2 rounded-lg transition ${formData.paymentMethod === 'insurance' ? 'border-[#10B981] bg-green-50' : 'border-gray-300'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="insurance"
                      checked={formData.paymentMethod === 'insurance'}
                      onChange={handleChange}
                      className="text-[#10B981]"
                    />
                    <span className="text-[#1F2937] font-medium">Insurance</span>
                  </label>
                  <label className={`flex items-center space-x-3 cursor-pointer p-4 border-2 rounded-lg transition ${formData.paymentMethod === 'clinic' ? 'border-[#10B981] bg-green-50' : 'border-gray-300'}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="clinic"
                      checked={formData.paymentMethod === 'clinic'}
                      onChange={handleChange}
                      className="text-[#10B981]"
                    />
                    <span className="text-[#1F2937] font-medium">Pay at Clinic</span>
                  </label>
                </div>

                {/* Card Details */}
                {formData.paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                        Card Number *
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border ${errors.cardNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent`}
                        placeholder="1234 5678 9012 3456"
                      />
                      {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                          Expiry Date *
                        </label>
                        <input
                          type="text"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 border ${errors.cardExpiry ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent`}
                          placeholder="MM/YY"
                        />
                        {errors.cardExpiry && <p className="text-red-500 text-sm mt-1">{errors.cardExpiry}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-[#1F2937] mb-2">
                          CVV *
                        </label>
                        <input
                          type="text"
                          name="cardCVV"
                          value={formData.cardCVV}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 border ${errors.cardCVV ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-[#10B981] focus:border-transparent`}
                          placeholder="123"
                        />
                        {errors.cardCVV && <p className="text-red-500 text-sm mt-1">{errors.cardCVV}</p>}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500 bg-green-50 p-3 rounded-lg">
                      <FaShieldAlt className="text-[#10B981]" />
                      <span>Your payment information is secure and encrypted</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 bg-[#10B981] text-white rounded-lg hover:bg-[#059669] transition font-bold text-lg"
              >
                Confirm Appointment & Pay ${doctor.fee + 10}
              </button>
            </form>
          </div>

          {/* Booking Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-20">
              <h3 className="text-xl font-bold text-[#1F2937] mb-4">Booking Summary</h3>
              
              {/* Doctor Info */}
              <div className="flex items-center space-x-3 mb-4 pb-4 border-b">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-[#1F2937]">{doctor.name}</p>
                  <p className="text-sm text-[#10B981]">{doctor.specialty}</p>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="space-y-3 mb-4 pb-4 border-b">
                {formData.date && (
                  <div className="flex items-center space-x-3 text-sm">
                    <FaCalendarAlt className="text-[#3BC3A3]" />
                    <span className="text-gray-600">
                      {new Date(formData.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                )}
                {formData.time && (
                  <div className="flex items-center space-x-3 text-sm">
                    <FaClock className="text-[#3BC3A3]" />
                    <span className="text-gray-600">{formData.time}</span>
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Consultation Fee:</span>
                  <span className="font-semibold">${doctor.fee}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Service Fee:</span>
                  <span className="font-semibold">$10</span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span className="text-[#10B981]">${doctor.fee + 10}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;

