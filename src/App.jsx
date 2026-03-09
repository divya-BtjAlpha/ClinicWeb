import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';
import DemoAIChatbot from './components/DemoAIChatbot';
import LandingPage from './pages/LandingPage';
import DoctorsPage from './pages/DoctorsPage';
import DoctorProfilePage from './pages/DoctorProfilePage';
import BookingPage from './pages/BookingPage';
import ConfirmationPage from './pages/ConfirmationPage';
import Dashboard from './pages/Dashboard';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import AISymptomChecker from './pages/AISymptomChecker';
import AIHealthRiskCalculator from './pages/AIHealthRiskCalculator';
import './App.css';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/doctor/:id" element={<DoctorProfilePage />} />
            <Route path="/booking/:id" element={<BookingPage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/ai-symptom-checker" element={<AISymptomChecker />} />
            <Route path="/ai-health-risk" element={<AIHealthRiskCalculator />} />
          </Routes>
        </main>
        <Footer />
        
        {/* Demo AI Chatbot from ai-chatbot-demo folder - Available on all pages */}
        <DemoAIChatbot />
      </div>
    </Router>
  );
};

export default App;