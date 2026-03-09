import React, { useState } from 'react';
import { FaCalendarAlt, FaClock, FaUserMd, FaFileAlt, FaHistory, FaPills, FaChartLine } from 'react-icons/fa';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  // Mock data - in a real app, this would come from an API
  const upcomingAppointments = [
    {
      id: 1,
      appointmentId: 'APT001',
      doctor: {
        name: 'Dr. Sarah Johnson',
        specialty: 'Cardiologist',
        image: 'https://randomuser.me/api/portraits/women/1.jpg',
        hospital: 'City Medical Center'
      },
      date: '2026-03-10',
      time: '10:00 AM',
      type: 'In-Person',
      status: 'Confirmed'
    },
    {
      id: 2,
      appointmentId: 'APT002',
      doctor: {
        name: 'Dr. Michael Chen',
        specialty: 'Pediatrician',
        image: 'https://randomuser.me/api/portraits/men/2.jpg',
        hospital: 'Children\'s Hospital'
      },
      date: '2026-03-12',
      time: '02:00 PM',
      type: 'Video',
      status: 'Confirmed'
    }
  ];

  const pastVisits = [
    {
      id: 1,
      appointmentId: 'APT890',
      doctor: {
        name: 'Dr. Emily Rodriguez',
        specialty: 'Dermatologist',
        image: 'https://randomuser.me/api/portraits/women/3.jpg',
        hospital: 'Skin Care Clinic'
      },
      date: '2026-02-15',
      time: '11:00 AM',
      type: 'In-Person',
      status: 'Completed'
    },
    {
      id: 2,
      appointmentId: 'APT845',
      doctor: {
        name: 'Dr. David Brown',
        specialty: 'General Physician',
        image: 'https://randomuser.me/api/portraits/men/8.jpg',
        hospital: 'Community Health Center'
      },
      date: '2026-01-20',
      time: '09:30 AM',
      type: 'In-Person',
      status: 'Completed'
    }
  ];

  const prescriptions = [
    {
      id: 1,
      medication: 'Amoxicillin 500mg',
      doctor: 'Dr. David Brown',
      date: '2026-01-20',
      dosage: '3 times daily',
      duration: '7 days'
    },
    {
      id: 2,
      medication: 'Ibuprofen 400mg',
      doctor: 'Dr. Emily Rodriguez',
      date: '2026-02-15',
      dosage: 'As needed',
      duration: '14 days'
    }
  ];

  const medicalRecords = [
    {
      id: 1,
      title: 'Blood Test Report',
      date: '2026-02-10',
      doctor: 'Dr. Sarah Johnson',
      type: 'Lab Report'
    },
    {
      id: 2,
      title: 'X-Ray Chest',
      date: '2026-01-15',
      doctor: 'Dr. James Wilson',
      type: 'Imaging'
    }
  ];

  const stats = [
    { icon: <FaCalendarAlt />, label: 'Total Appointments', value: '24', color: 'bg-green-500' },
    { icon: <FaHistory />, label: 'Completed Visits', value: '18', color: 'bg-green-500' },
    { icon: <FaPills />, label: 'Active Prescriptions', value: '3', color: 'bg-purple-500' },
    { icon: <FaFileAlt />, label: 'Medical Records', value: '12', color: 'bg-orange-500' }
  ];

  const AppointmentCard = ({ appointment, isPast = false }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <img
            src={appointment.doctor.image}
            alt={appointment.doctor.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-[#10B981]"
          />
          <div>
            <h3 className="text-lg font-bold text-[#1F2937]">{appointment.doctor.name}</h3>
            <p className="text-[#10B981] text-sm">{appointment.doctor.specialty}</p>
            <p className="text-gray-500 text-sm">{appointment.doctor.hospital}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          appointment.status === 'Confirmed' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
        }`}>
          {appointment.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2 text-gray-600">
          <FaCalendarAlt className="text-[#3BC3A3]" />
          <span className="text-sm">
            {new Date(appointment.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600">
          <FaClock className="text-[#3BC3A3]" />
          <span className="text-sm">{appointment.time}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <span className="text-sm text-gray-600">
          {appointment.type} Consultation
        </span>
        <div className="space-x-2">
          {!isPast && (
            <>
              <button className="px-4 py-2 text-sm border-2 border-[#10B981] text-[#10B981] rounded-lg hover:bg-[#10B981] hover:text-white transition font-medium">
                Reschedule
              </button>
              <button className="px-4 py-2 text-sm bg-[#10B981] text-white rounded-lg hover:bg-[#059669] transition font-medium">
                View Details
              </button>
            </>
          )}
          {isPast && (
            <button className="px-4 py-2 text-sm bg-[#10B981] text-white rounded-lg hover:bg-[#059669] transition font-medium">
              View Report
            </button>
          )}
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-3">Appointment ID: {appointment.appointmentId}</p>
    </div>
  );

  return (
    <div className="bg-[#F7FAFC] min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Patient Dashboard</h1>
          <p className="text-xl text-green-50">Manage your appointments and health records</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-[#1F2937]">{stat.value}</p>
                </div>
                <div className={`${stat.color} text-white p-4 rounded-lg text-2xl`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Tabs */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="border-b mb-6">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`px-6 py-3 font-semibold transition ${
                  activeTab === 'upcoming'
                    ? 'text-[#10B981] border-b-2 border-[#10B981]'
                    : 'text-gray-500 hover:text-[#10B981]'
                }`}
              >
                Upcoming Appointments
              </button>
              <button
                onClick={() => setActiveTab('past')}
                className={`px-6 py-3 font-semibold transition ${
                  activeTab === 'past'
                    ? 'text-[#10B981] border-b-2 border-[#10B981]'
                    : 'text-gray-500 hover:text-[#10B981]'
                }`}
              >
                Past Visits
              </button>
              <button
                onClick={() => setActiveTab('prescriptions')}
                className={`px-6 py-3 font-semibold transition ${
                  activeTab === 'prescriptions'
                    ? 'text-[#10B981] border-b-2 border-[#10B981]'
                    : 'text-gray-500 hover:text-[#10B981]'
                }`}
              >
                Prescriptions
              </button>
              <button
                onClick={() => setActiveTab('records')}
                className={`px-6 py-3 font-semibold transition ${
                  activeTab === 'records'
                    ? 'text-[#10B981] border-b-2 border-[#10B981]'
                    : 'text-gray-500 hover:text-[#10B981]'
                }`}
              >
                Medical Records
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div>
            {activeTab === 'upcoming' && (
              <div className="space-y-6">
                {upcomingAppointments.map(appointment => (
                  <AppointmentCard key={appointment.id} appointment={appointment} />
                ))}
              </div>
            )}

            {activeTab === 'past' && (
              <div className="space-y-6">
                {pastVisits.map(appointment => (
                  <AppointmentCard key={appointment.id} appointment={appointment} isPast={true} />
                ))}
              </div>
            )}

            {activeTab === 'prescriptions' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {prescriptions.map(prescription => (
                  <div key={prescription.id} className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border-2 border-purple-200">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#1F2937] mb-1">
                          {prescription.medication}
                        </h3>
                        <p className="text-sm text-gray-600">Prescribed by {prescription.doctor}</p>
                      </div>
                      <FaPills className="text-3xl text-purple-500" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Dosage:</span>
                        <span className="font-semibold">{prescription.dosage}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Duration:</span>
                        <span className="font-semibold">{prescription.duration}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-semibold">{prescription.date}</span>
                      </div>
                    </div>
                    <button className="mt-4 w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium">
                      Download Prescription
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'records' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {medicalRecords.map(record => (
                  <div key={record.id} className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border-2 border-orange-200">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#1F2937] mb-1">
                          {record.title}
                        </h3>
                        <p className="text-sm text-gray-600">By {record.doctor}</p>
                      </div>
                      <FaFileAlt className="text-3xl text-orange-500" />
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Type:</span>
                        <span className="font-semibold">{record.type}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-semibold">{record.date}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition font-medium">
                        View
                      </button>
                      <button className="flex-1 px-4 py-2 border-2 border-orange-600 text-orange-600 rounded-lg hover:bg-orange-600 hover:text-white transition font-medium">
                        Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

