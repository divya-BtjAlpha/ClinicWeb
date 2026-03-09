import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStethoscope, FaExclamationTriangle, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import { analyzeSymptoms } from '../services/aiService';

const AISymptomChecker = () => {
  const navigate = useNavigate();
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [duration, setDuration] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const commonSymptoms = [
    'Fever', 'Cough', 'Headache', 'Body Pain', 'Sore Throat',
    'Fatigue', 'Nausea', 'Vomiting', 'Diarrhea', 'Chest Pain',
    'Shortness of Breath', 'Dizziness', 'Abdominal Pain', 'Rash',
    'Loss of Appetite', 'Chills', 'Sweating', 'Runny Nose'
  ];

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const handleAnalyze = async () => {
    if (selectedSymptoms.length === 0) {
      alert('Please select at least one symptom');
      return;
    }

    if (!duration) {
      alert('Please select symptom duration');
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeSymptoms(selectedSymptoms, duration);
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Failed to analyze symptoms. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'mild': return 'text-green-600 bg-green-50 border-green-200';
      case 'moderate': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'severe': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'emergency': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] rounded-full mb-6 shadow-lg">
            <FaStethoscope className="text-4xl text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            AI Symptom Checker
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Describe your symptoms and our AI will analyze them to provide preliminary insights.
          </p>
          <div className="mt-4 inline-block px-4 py-2 bg-yellow-100 border-2 border-yellow-300 rounded-lg">
            <p className="text-sm font-semibold text-yellow-800">
              ⚠️ This is not a diagnosis. Always consult a healthcare professional.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Left: Symptom Selection */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 h-fit">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <FaStethoscope className="text-[#10B981]" />
              Select Your Symptoms
            </h2>
            
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                How long have you had these symptoms?
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#10B981] text-sm font-medium"
              >
                <option value="">Select duration</option>
                <option value="less than 24 hours">Less than 24 hours</option>
                <option value="1-3 days">1-3 days</option>
                <option value="4-7 days">4-7 days</option>
                <option value="1-2 weeks">1-2 weeks</option>
                <option value="more than 2 weeks">More than 2 weeks</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Select your symptoms: ({selectedSymptoms.length} selected)
              </label>
              <div className="grid grid-cols-2 gap-2">
                {commonSymptoms.map((symptom) => (
                  <button
                    key={symptom}
                    onClick={() => toggleSymptom(symptom)}
                    className={`px-3 py-2.5 rounded-xl font-medium text-sm transition-all ${
                      selectedSymptoms.includes(symptom)
                        ? 'bg-[#10B981] text-white shadow-lg scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {symptom}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || selectedSymptoms.length === 0 || !duration}
              className="w-full px-6 py-4 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white font-bold text-lg rounded-xl hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {isAnalyzing ? (
                <>
                  <FaSpinner className="animate-spin text-xl" />
                  Analyzing Symptoms...
                </>
              ) : (
                <>
                  <FaStethoscope />
                  Analyze Symptoms
                </>
              )}
            </button>

            <p className="text-xs text-gray-500 mt-3 text-center">
              This analysis is powered by AI and is for informational purposes only
            </p>
          </div>

          {/* Right: Analysis Results */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 h-fit lg:sticky lg:top-6">
            {!analysis ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center text-gray-400">
                <FaStethoscope className="text-6xl mb-4 opacity-50" />
                <p className="text-lg font-semibold text-gray-500">
                  Select symptoms and click analyze
                </p>
                <p className="text-sm text-gray-400 mt-2">
                  Your AI-powered health insights will appear here
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Analysis Results
                  </h2>
                  <button
                    onClick={() => setAnalysis(null)}
                    className="text-sm text-gray-600 hover:text-gray-800 font-medium"
                  >
                    New Check
                  </button>
                </div>

                {/* Severity Alert */}
                <div className={`p-4 rounded-xl border-2 ${getSeverityColor(analysis.severity)}`}>
                  <div className="flex items-center gap-3">
                    <FaExclamationTriangle className="text-2xl flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-sm">Severity Level</p>
                      <p className="text-lg font-black uppercase">{analysis.severity}</p>
                    </div>
                  </div>
                </div>

                {/* Emergency Warning */}
                {analysis.immediate_action_required && (
                  <div className="p-4 bg-red-500 text-white rounded-xl animate-pulse">
                    <p className="font-black text-lg mb-2">⚠️ SEEK IMMEDIATE MEDICAL ATTENTION</p>
                    <p className="text-sm">Call emergency services or go to the nearest hospital now.</p>
                  </div>
                )}

                {/* Possible Conditions */}
                <div>
                  <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <FaCheckCircle className="text-[#10B981]" />
                    Possible Conditions
                  </h3>
                  <div className="space-y-3">
                    {analysis.possible_conditions?.map((condition, index) => (
                      <div key={index} className="p-4 bg-gradient-to-r from-gray-50 to-green-50 rounded-xl border border-gray-200">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-gray-900">{condition.name}</h4>
                          <span className="px-3 py-1 bg-[#10B981] text-white rounded-full text-sm font-bold">
                            {condition.probability}%
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{condition.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended Specialist */}
                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
                  <p className="text-sm text-gray-600 mb-1 font-semibold">Recommended Specialist</p>
                  <p className="font-black text-[#10B981] text-xl">
                    {analysis.recommended_specialist}
                  </p>
                </div>

                {/* General Advice */}
                <div className="p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
                  <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <FaCheckCircle className="text-blue-600" />
                    What You Should Do
                  </h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {analysis.general_advice}
                  </p>
                </div>

                {/* Disclaimer */}
                <div className="p-4 bg-yellow-50 border-2 border-yellow-300 rounded-xl">
                  <p className="text-xs text-yellow-800 font-semibold leading-relaxed">
                    ⚠️ {analysis.disclaimer}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => navigate('/doctors')}
                    className="flex-1 px-6 py-3 bg-[#10B981] text-white font-bold rounded-xl hover:bg-[#059669] transition-colors flex items-center justify-center gap-2"
                  >
                    <FaCheckCircle />
                    Book Appointment
                  </button>
                  <button
                    onClick={() => {
                      setAnalysis(null);
                      setSelectedSymptoms([]);
                      setDuration('');
                    }}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    New Check
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="mt-12 p-6 bg-red-50 border-2 border-red-300 rounded-2xl">
          <h3 className="font-black text-red-800 mb-3 flex items-center gap-2 text-lg">
            <FaExclamationTriangle />
            Important Medical Disclaimer
          </h3>
          <p className="text-sm text-red-700 leading-relaxed">
            This AI symptom checker is for informational purposes only and should not be used as a substitute 
            for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician 
            or other qualified health provider with any questions you may have regarding a medical condition. 
            Never disregard professional medical advice or delay in seeking it because of something you have 
            read here. <strong>If you think you may have a medical emergency, call your doctor or emergency services immediately.</strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AISymptomChecker;
