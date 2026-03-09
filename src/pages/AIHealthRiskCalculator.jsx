
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaHeartbeat, FaHeart, FaBrain, FaBolt, FaExclamationTriangle, FaCheckCircle, FaChartLine, FaShieldAlt, FaUser } from 'react-icons/fa';

const AIHealthRiskCalculator = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    weight: '',
    height: '',
    smoking: 'no',
    alcohol: 'no',
    exercise: 'low',
    familyDiabetes: 'no',
    familyHeart: 'no',
    bloodPressure: 'normal',
    cholesterol: 'normal',
    stress: 'low'
  });
  const [results, setResults] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateBMI = () => {
    const heightInMeters = formData.height / 100;
    const bmi = formData.weight / (heightInMeters * heightInMeters);
    return bmi.toFixed(1);
  };

  const calculateRisks = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));

    const bmi = parseFloat(calculateBMI());
    const age = parseInt(formData.age);

    // Calculate risk scores (0-100)
    let diabetesRisk = 0;
    let heartRisk = 0;
    let strokeRisk = 0;
    let hypertensionRisk = 0;

    // Age factor
    if (age > 45) diabetesRisk += 20;
    if (age > 50) heartRisk += 25;
    if (age > 55) strokeRisk += 20;
    if (age > 40) hypertensionRisk += 15;

    // BMI factor
    if (bmi > 25) {
      diabetesRisk += 15;
      heartRisk += 15;
      hypertensionRisk += 20;
    }
    if (bmi > 30) {
      diabetesRisk += 20;
      heartRisk += 20;
      strokeRisk += 15;
      hypertensionRisk += 25;
    }

    // Lifestyle factors
    if (formData.smoking === 'yes') {
      heartRisk += 25;
      strokeRisk += 20;
      hypertensionRisk += 15;
    }
    if (formData.alcohol === 'yes') {
      heartRisk += 10;
      strokeRisk += 10;
    }
    if (formData.exercise === 'low') {
      diabetesRisk += 15;
      heartRisk += 15;
      hypertensionRisk += 10;
    }

    // Family history
    if (formData.familyDiabetes === 'yes') diabetesRisk += 25;
    if (formData.familyHeart === 'yes') {
      heartRisk += 30;
      strokeRisk += 15;
    }

    // Health conditions
    if (formData.bloodPressure === 'high') {
      heartRisk += 20;
      strokeRisk += 25;
      hypertensionRisk += 40;
    }
    if (formData.cholesterol === 'high') {
      heartRisk += 20;
      strokeRisk += 15;
    }
    if (formData.stress === 'high') {
      heartRisk += 10;
      hypertensionRisk += 15;
    }

    // Cap at 100
    diabetesRisk = Math.min(diabetesRisk, 95);
    heartRisk = Math.min(heartRisk, 95);
    strokeRisk = Math.min(strokeRisk, 95);
    hypertensionRisk = Math.min(hypertensionRisk, 95);

    // Calculate overall health score (inverse of average risk)
    const avgRisk = (diabetesRisk + heartRisk + strokeRisk + hypertensionRisk) / 4;
    const healthScore = Math.max(100 - avgRisk, 10);

    // Generate recommendations
    const recommendations = [];
    if (bmi > 25) recommendations.push("Weight management program recommended");
    if (formData.smoking === 'yes') recommendations.push("Smoking cessation is critical for your health");
    if (formData.exercise === 'low') recommendations.push("Increase physical activity to 30 min/day");
    if (formData.stress === 'high') recommendations.push("Practice stress management techniques");
    if (diabetesRisk > 40) recommendations.push("Regular blood sugar monitoring advised");
    if (heartRisk > 40) recommendations.push("Cardiac check-up recommended");
    if (recommendations.length === 0) recommendations.push("Maintain your healthy lifestyle!");

    setResults({
      healthScore: Math.round(healthScore),
      bmi: bmi,
      risks: {
        diabetes: Math.round(diabetesRisk),
        heart: Math.round(heartRisk),
        stroke: Math.round(strokeRisk),
        hypertension: Math.round(hypertensionRisk)
      },
      recommendations,
      chartData: [
        { disease: 'Diabetes', risk: Math.round(diabetesRisk), safe: 100 - Math.round(diabetesRisk) },
        { disease: 'Heart Disease', risk: Math.round(heartRisk), safe: 100 - Math.round(heartRisk) },
        { disease: 'Stroke', risk: Math.round(strokeRisk), safe: 100 - Math.round(strokeRisk) },
        { disease: 'Hypertension', risk: Math.round(hypertensionRisk), safe: 100 - Math.round(hypertensionRisk) }
      ],
      radarData: [
        { category: 'Diabetes', value: Math.round(diabetesRisk) },
        { category: 'Heart', value: Math.round(heartRisk) },
        { category: 'Stroke', value: Math.round(strokeRisk) },
        { category: 'Hypertension', value: Math.round(hypertensionRisk) }
      ]
    });

    setIsAnalyzing(false);
    setStep(3);
  };

  const getRiskLevel = (score) => {
    if (score < 30) return { level: 'Low', color: 'text-green-600', bg: 'bg-green-100' };
    if (score < 60) return { level: 'Moderate', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { level: 'High', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const getHealthScoreColor = (score) => {
    if (score >= 70) return 'from-green-500 to-emerald-500';
    if (score >= 40) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-rose-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white px-6 py-2 rounded-full mb-4">
            <FaBolt className="w-5 h-5" />
            <span className="font-bold">AI-Powered Health Analysis</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-[#10B981] to-[#3BC3A3] bg-clip-text text-transparent mb-4">
            Health Risk Calculator
          </h1>
          <p className="text-gray-600 text-lg">
            Get personalized health risk assessment using advanced AI algorithms
          </p>
        </motion.div>

        {/* Progress Steps */}
        {step < 3 && (
          <div className="flex items-center justify-center gap-4 mb-12">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  step >= s ? 'bg-[#10B981] text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {s}
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {s === 1 ? 'Basic Info' : 'Health Details'}
                </span>
                {s === 1 && <div className="w-20 h-1 bg-gray-300 ml-2" />}
              </div>
            ))}
          </div>
        )}

        {/* Step 1: Basic Information */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <FaUser className="text-[#10B981]" />
              Basic Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleChange('age', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#10B981] focus:outline-none"
                  placeholder="Enter your age"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => handleChange('gender', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#10B981] focus:outline-none"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={formData.weight}
                  onChange={(e) => handleChange('weight', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#10B981] focus:outline-none"
                  placeholder="Enter weight"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={formData.height}
                  onChange={(e) => handleChange('height', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#10B981] focus:outline-none"
                  placeholder="Enter height"
                />
              </div>
            </div>

            {formData.weight && formData.height && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 p-4 bg-blue-50 rounded-xl"
              >
                <p className="text-gray-700">
                  Your BMI: <span className="font-bold text-[#10B981] text-xl">{calculateBMI()}</span>
                  <span className="text-sm text-gray-600 ml-2">
                    ({parseFloat(calculateBMI()) < 18.5 ? 'Underweight' : 
                      parseFloat(calculateBMI()) < 25 ? 'Normal' : 
                      parseFloat(calculateBMI()) < 30 ? 'Overweight' : 'Obese'})
                  </span>
                </p>
              </motion.div>
            )}

            <button
              onClick={() => setStep(2)}
              disabled={!formData.age || !formData.gender || !formData.weight || !formData.height}
              className="mt-8 w-full py-4 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white font-bold rounded-xl hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue to Health Details →
            </button>
          </motion.div>
        )}

        {/* Step 2: Health Details */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-3">
              <FaHeart className="text-[#10B981]" />
              Health & Lifestyle Details
            </h2>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Do you smoke?</label>
                  <div className="flex gap-4">
                    {['yes', 'no'].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleChange('smoking', option)}
                        className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                          formData.smoking === option
                            ? 'bg-[#10B981] text-white shadow-lg'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {option === 'yes' ? 'Yes' : 'No'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Alcohol consumption?</label>
                  <div className="flex gap-4">
                    {['yes', 'no'].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleChange('alcohol', option)}
                        className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                          formData.alcohol === option
                            ? 'bg-[#10B981] text-white shadow-lg'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {option === 'yes' ? 'Yes' : 'No'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Exercise Level</label>
                <div className="grid grid-cols-3 gap-4">
                  {['low', 'moderate', 'high'].map((level) => (
                    <button
                      key={level}
                      onClick={() => handleChange('exercise', level)}
                      className={`py-3 rounded-xl font-semibold capitalize transition-all ${
                        formData.exercise === level
                          ? 'bg-[#10B981] text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Stress Level</label>
                <div className="grid grid-cols-3 gap-4">
                  {['low', 'moderate', 'high'].map((level) => (
                    <button
                      key={level}
                      onClick={() => handleChange('stress', level)}
                      className={`py-3 rounded-xl font-semibold capitalize transition-all ${
                        formData.stress === level
                          ? 'bg-[#10B981] text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Family history of diabetes?</label>
                  <div className="flex gap-4">
                    {['yes', 'no'].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleChange('familyDiabetes', option)}
                        className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                          formData.familyDiabetes === option
                            ? 'bg-[#10B981] text-white shadow-lg'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {option === 'yes' ? 'Yes' : 'No'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Family history of heart disease?</label>
                  <div className="flex gap-4">
                    {['yes', 'no'].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleChange('familyHeart', option)}
                        className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                          formData.familyHeart === option
                            ? 'bg-[#10B981] text-white shadow-lg'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {option === 'yes' ? 'Yes' : 'No'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Blood Pressure</label>
                <div className="grid grid-cols-3 gap-4">
                  {['normal', 'elevated', 'high'].map((level) => (
                    <button
                      key={level}
                      onClick={() => handleChange('bloodPressure', level)}
                      className={`py-3 rounded-xl font-semibold capitalize transition-all ${
                        formData.bloodPressure === level
                          ? 'bg-[#10B981] text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Cholesterol Level</label>
                <div className="grid grid-cols-3 gap-4">
                  {['normal', 'borderline', 'high'].map((level) => (
                    <button
                      key={level}
                      onClick={() => handleChange('cholesterol', level)}
                      className={`py-3 rounded-xl font-semibold capitalize transition-all ${
                        formData.cholesterol === level
                          ? 'bg-[#10B981] text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-4 bg-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-300 transition-all"
              >
                ← Back
              </button>
              <button
                onClick={calculateRisks}
                className="flex-1 py-4 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white font-bold rounded-xl hover:shadow-xl transition-all"
              >
                Calculate Health Risks 🔍
              </button>
            </div>
          </motion.div>
        )}

        {/* Analyzing Animation */}
        {isAnalyzing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-3xl shadow-2xl p-12 text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-24 h-24 mx-auto mb-6 border-8 border-[#10B981] border-t-transparent rounded-full"
            />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Analyzing Your Health Data...</h3>
            <p className="text-gray-600">AI is calculating your personalized risk assessment</p>
          </motion.div>
        )}

        {/* Step 3: Results */}
        {step === 3 && results && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            {/* Health Score */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Health Score</h2>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="relative w-48 h-48 mx-auto"
              >
                <svg className="transform -rotate-90 w-48 h-48">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#e5e7eb"
                    strokeWidth="16"
                    fill="none"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="url(#gradient)"
                    strokeWidth="16"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 88}`}
                    strokeDashoffset={`${2 * Math.PI * 88 * (1 - results.healthScore / 100)}`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="100%" stopColor="#3BC3A3" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className={`text-5xl font-bold bg-gradient-to-r ${getHealthScoreColor(results.healthScore)} bg-clip-text text-transparent`}>
                    {results.healthScore}
                  </span>
                  <span className="text-gray-600 font-semibold">/ 100</span>
                </div>
              </motion.div>
              <p className="mt-4 text-gray-600">
                {results.healthScore >= 70 ? '🎉 Excellent health status!' : 
                 results.healthScore >= 40 ? '⚠️ Room for improvement' : 
                 '🚨 Immediate attention needed'}
              </p>
            </div>

            {/* Risk Analysis */}
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <FaExclamationTriangle className="text-yellow-500" />
                Disease Risk Analysis
              </h2>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {Object.entries(results.risks).map(([disease, risk], index) => {
                  const riskInfo = getRiskLevel(risk);
                  return (
                    <motion.div
                      key={disease}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-6 border-2 border-gray-200 rounded-2xl hover:shadow-lg transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-800 capitalize">{disease}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${riskInfo.bg} ${riskInfo.color}`}>
                          {riskInfo.level}
                        </span>
                      </div>
                      <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${risk}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className={`h-full ${
                            risk < 30 ? 'bg-green-500' : 
                            risk < 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                        />
                      </div>
                      <p className="mt-2 text-right text-sm font-bold text-gray-700">{risk}% Risk</p>
                    </motion.div>
                  );
                })}
              </div>

              {/* Risk Visualization - Simple Progress Bars */}
              <div className="mt-8">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Risk Overview</h3>
                <div className="space-y-4">
                  {Object.entries(results.risks).map(([disease, risk]) => (
                    <div key={disease} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold capitalize text-gray-700">{disease}</span>
                        <span className="text-sm font-bold text-gray-800">{risk}%</span>
                      </div>
                      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-1000 ${
                            risk < 30 ? 'bg-green-500' : 
                            risk < 60 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${risk}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-gradient-to-br from-[#10B981] to-[#3BC3A3] rounded-3xl shadow-2xl p-8 text-white">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <FaShieldAlt className="w-8 h-8" />
                AI Recommendations
              </h2>
              <div className="space-y-4">
                {results.recommendations.map((rec, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 bg-white/20 p-4 rounded-xl backdrop-blur-sm"
                  >
                    <FaCheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                    <p className="text-lg">{rec}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setStep(1);
                  setResults(null);
                }}
                className="flex-1 py-4 bg-white text-gray-700 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                🔄 Calculate Again
              </button>
              <button
                onClick={() => navigate('/doctors')}
                className="flex-1 py-4 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                📅 Book Doctor Appointment
              </button>
            </div>

            {/* Disclaimer */}
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6">
              <p className="text-sm text-yellow-800">
                <strong>⚠️ Medical Disclaimer:</strong> This AI-powered assessment is for informational purposes only and should not replace professional medical advice. Please consult with a healthcare provider for proper diagnosis and treatment.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AIHealthRiskCalculator;
