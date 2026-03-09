import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserMd, FaVideo, FaAmbulance, FaFlask, FaHeartbeat, FaPills, FaXRay, FaBaby, FaBrain, FaTooth, FaEye, FaBone } from 'react-icons/fa';

const ServicesPage = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: <FaUserMd className="text-5xl" />,
      title: 'General Consultation',
      description: 'Comprehensive health checkups and consultations with experienced doctors',
      features: ['Physical examination', 'Health assessment', 'Medical advice', 'Treatment planning'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <FaVideo className="text-5xl" />,
      title: 'Video Consultation',
      description: 'Connect with doctors from the comfort of your home through secure video calls',
      features: ['24/7 availability', 'Instant connect', 'E-prescriptions', 'Follow-up support'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <FaAmbulance className="text-5xl" />,
      title: 'Emergency Care',
      description: 'Round-the-clock emergency medical services for critical situations',
      features: ['24/7 emergency', 'Rapid response', 'Expert trauma care', 'ICU facilities'],
      color: 'from-red-500 to-red-600'
    },
    {
      icon: <FaFlask className="text-5xl" />,
      title: 'Lab Tests',
      description: 'Comprehensive diagnostic services with accurate and timely results',
      features: ['Blood tests', 'Urine analysis', 'Pathology', 'Home sample collection'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <FaHeartbeat className="text-5xl" />,
      title: 'Health Checkups',
      description: 'Complete health screening packages for preventive care',
      features: ['Full body checkup', 'Heart screening', 'Diabetes screening', 'Cancer screening'],
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: <FaPills className="text-5xl" />,
      title: 'Pharmacy',
      description: 'Online medicine ordering with home delivery services',
      features: ['Prescription medicines', 'OTC products', 'Health supplements', 'Home delivery'],
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: <FaXRay className="text-5xl" />,
      title: 'Radiology & Imaging',
      description: 'Advanced imaging services including X-ray, CT scan, and MRI',
      features: ['X-Ray', 'CT Scan', 'MRI', 'Ultrasound'],
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: <FaBaby className="text-5xl" />,
      title: 'Maternity Care',
      description: 'Comprehensive care for mothers and newborns',
      features: ['Prenatal care', 'Delivery services', 'Postnatal care', 'Pediatric care'],
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: <FaBrain className="text-5xl" />,
      title: 'Mental Health',
      description: 'Professional counseling and psychiatric services',
      features: ['Counseling', 'Therapy sessions', 'Stress management', 'Psychiatric care'],
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: <FaTooth className="text-5xl" />,
      title: 'Dental Care',
      description: 'Complete dental services for oral health',
      features: ['Dental checkup', 'Teeth cleaning', 'Root canal', 'Cosmetic dentistry'],
      color: 'from-blue-400 to-blue-500'
    },
    {
      icon: <FaEye className="text-5xl" />,
      title: 'Eye Care',
      description: 'Comprehensive eye examinations and treatments',
      features: ['Eye checkup', 'Vision testing', 'Cataract surgery', 'LASIK'],
      color: 'from-green-400 to-green-500'
    },
    {
      icon: <FaBone className="text-5xl" />,
      title: 'Physiotherapy',
      description: 'Rehabilitation and physical therapy services',
      features: ['Pain management', 'Injury rehabilitation', 'Sports therapy', 'Post-surgery care'],
      color: 'from-yellow-500 to-yellow-600'
    }
  ];

  return (
    <div className="bg-[#F7FAFC] min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-green-50 max-w-3xl mx-auto">
            Comprehensive healthcare services designed to meet all your medical needs
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`bg-gradient-to-r ${service.color} text-white p-8 text-center`}>
                <div className="flex justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold">{service.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <span className="w-2 h-2 bg-[#3BC3A3] rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate('/doctors')}
                  className="w-full px-4 py-3 bg-[#10B981] text-white rounded-lg hover:bg-[#059669] transition font-semibold"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-[#1F2937] text-center mb-8">
            Why Choose Our Services?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUserMd className="text-3xl text-[#10B981]" />
              </div>
              <h3 className="font-bold text-[#1F2937] mb-2">Expert Doctors</h3>
              <p className="text-sm text-gray-600">Highly qualified and experienced medical professionals</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaHeartbeat className="text-3xl text-[#3BC3A3]" />
              </div>
              <h3 className="font-bold text-[#1F2937] mb-2">Quality Care</h3>
              <p className="text-sm text-gray-600">Patient-centered care with the latest medical technology</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaAmbulance className="text-3xl text-purple-600" />
              </div>
              <h3 className="font-bold text-[#1F2937] mb-2">24/7 Support</h3>
              <p className="text-sm text-gray-600">Round-the-clock emergency and support services</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaFlask className="text-3xl text-orange-600" />
              </div>
              <h3 className="font-bold text-[#1F2937] mb-2">Advanced Facilities</h3>
              <p className="text-sm text-gray-600">State-of-the-art medical equipment and facilities</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-[#10B981] to-[#3BC3A3] rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-green-50">
            Book an appointment with our specialists today
          </p>
          <button
            onClick={() => navigate('/doctors')}
            className="px-8 py-4 bg-white text-[#10B981] rounded-full font-bold text-lg hover:shadow-2xl transition transform hover:scale-105"
          >
            Find a Doctor Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;

