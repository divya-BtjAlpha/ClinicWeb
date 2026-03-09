// AI Service - Handles all AI-related API calls
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI (FREE API)
const genAI = new GoogleGenerativeAI('AIzaSyBvH9KzJ3X4YFjGTJKpqR3rF8dW2nL5mPo'); // You can replace with your own key

export const chatWithAI = async (message, chatHistory = []) => {
  try {
    // Try to use real Gemini AI first
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      
      // Build conversation context
      const context = `You are a helpful medical assistant AI for a healthcare booking platform. 
      You help users with:
      - Booking appointments with doctors
      - Understanding symptoms (but always recommend seeing a doctor)
      - Finding the right specialist
      - General health information
      - Platform navigation
      
      Important: Always be empathetic, professional, and remind users that you're not a replacement for professional medical advice.
      Keep responses concise but helpful.
      
      User's message: ${message}`;
      
      const result = await model.generateContent(context);
      const response = await result.response;
      const aiText = response.text();
      
      return aiText;
    } catch (aiError) {
      console.log('Using fallback responses:', aiError);
      // Fallback to smart mock responses if API fails
      const lowerMessage = message.toLowerCase();
    
      if (lowerMessage.includes('appointment') || lowerMessage.includes('book')) {
        return "I can help you book an appointment! Please let me know:\n\n1. What type of specialist do you need?\n2. Your preferred date and time\n3. Your location\n\nOr you can click 'Book Appointment' button to browse our doctors directly.";
      }
      
      if (lowerMessage.includes('symptom') || lowerMessage.includes('fever') || lowerMessage.includes('pain')) {
        return "I understand you're experiencing symptoms. For a detailed analysis, I recommend using our AI Symptom Checker. However, please note:\n\n⚠️ If you're experiencing severe symptoms or an emergency, please call emergency services immediately.\n\nFor non-emergency symptoms, would you like me to help you find a suitable doctor?";
      }
      
      if (lowerMessage.includes('doctor') || lowerMessage.includes('specialist')) {
        return "We have 500+ qualified doctors across all specialties. I can help you find the right doctor based on:\n\n• Your symptoms or health concern\n• Location preference\n• Doctor ratings and reviews\n• Availability\n\nWhat specialty or health concern are you looking for?";
      }
      
      if (lowerMessage.includes('cost') || lowerMessage.includes('price') || lowerMessage.includes('fee')) {
        return "Our consultation fees vary by doctor and specialty:\n\n• General Physician: ₹300-800\n• Specialists: ₹500-1500\n• Video Consultation: Usually 20% less than in-person\n\nYou can filter doctors by consultation fee when booking. Would you like to see available doctors?";
      }
      
      if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return "Hello! 👋 I'm your AI medical assistant. I'm here to help you with:\n\n• Booking appointments\n• Finding the right doctor\n• Answering general health questions\n• Navigating our services\n\nHow can I assist you today?";
      }
      
      if (lowerMessage.includes('thank')) {
        return "You're welcome! 😊 Is there anything else I can help you with today? Remember, I'm here 24/7 to assist you!";
      }
      
      // Default response
      return `I understand you're asking about "${message}". While I can help with general information, please remember that I'm an AI assistant and not a replacement for professional medical advice.\n\nI can help you with:\n• Finding and booking doctors\n• General health information\n• Appointment scheduling\n• Service information\n\nWhat would you like to know more about?`;
    }
    
  } catch (error) {
    console.error('AI Chat Error:', error);
    return "I apologize, but I'm having trouble processing your request right now. Please try again in a moment, or feel free to browse our doctors directly.";
  }
};

export const analyzeSymptoms = async (symptoms, duration = '') => {
  try {
    // MOCK RESPONSE - Replace with actual AI API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const symptomsArray = Array.isArray(symptoms) ? symptoms : [symptoms];
    const hasEmergencySymptoms = symptomsArray.some(s => 
      s.toLowerCase().includes('chest pain') || 
      s.toLowerCase().includes('difficulty breathing') ||
      s.toLowerCase().includes('severe bleeding')
    );
    
    const hasSevereSymptoms = symptomsArray.some(s =>
      s.toLowerCase().includes('high fever') ||
      s.toLowerCase().includes('severe pain')
    );
    
    // Mock analysis based on symptoms
    const mockAnalysis = {
      possible_conditions: [],
      severity: hasEmergencySymptoms ? 'emergency' : hasSevereSymptoms ? 'severe' : symptomsArray.length > 3 ? 'moderate' : 'mild',
      recommended_specialist: 'General Physician',
      immediate_action_required: hasEmergencySymptoms,
      general_advice: 'Based on your symptoms, I recommend consulting a healthcare professional for proper diagnosis.',
      disclaimer: 'This is not a medical diagnosis. Please consult a healthcare professional for accurate diagnosis and treatment.'
    };
    
    // Determine conditions based on symptoms
    if (symptomsArray.some(s => s.toLowerCase().includes('fever'))) {
      mockAnalysis.possible_conditions.push({
        name: 'Viral Infection',
        probability: 70,
        description: 'Common viral infections can cause fever along with other symptoms.'
      });
      mockAnalysis.possible_conditions.push({
        name: 'Bacterial Infection',
        probability: 20,
        description: 'Bacterial infections may require antibiotic treatment.'
      });
    }
    
    if (symptomsArray.some(s => s.toLowerCase().includes('cough'))) {
      mockAnalysis.possible_conditions.push({
        name: 'Respiratory Infection',
        probability: 65,
        description: 'Could be common cold, flu, or other respiratory conditions.'
      });
      mockAnalysis.recommended_specialist = 'Pulmonologist';
    }
    
    if (symptomsArray.some(s => s.toLowerCase().includes('headache'))) {
      mockAnalysis.possible_conditions.push({
        name: 'Tension Headache',
        probability: 50,
        description: 'Common type of headache often related to stress or muscle tension.'
      });
      mockAnalysis.possible_conditions.push({
        name: 'Migraine',
        probability: 30,
        description: 'Severe headache that may be accompanied by nausea and sensitivity to light.'
      });
      mockAnalysis.recommended_specialist = 'Neurologist';
    }
    
    if (symptomsArray.some(s => s.toLowerCase().includes('stomach') || s.toLowerCase().includes('abdominal'))) {
      mockAnalysis.possible_conditions.push({
        name: 'Gastroenteritis',
        probability: 60,
        description: 'Inflammation of the stomach and intestines, often caused by viral infection.'
      });
      mockAnalysis.recommended_specialist = 'Gastroenterologist';
    }
    
    // If no specific conditions identified
    if (mockAnalysis.possible_conditions.length === 0) {
      mockAnalysis.possible_conditions.push({
        name: 'General Health Concern',
        probability: 80,
        description: 'Your symptoms require professional evaluation for accurate diagnosis.'
      });
    }
    
    // Set general advice based on severity
    if (mockAnalysis.severity === 'emergency') {
      mockAnalysis.general_advice = '⚠️ SEEK IMMEDIATE MEDICAL ATTENTION. Call emergency services or go to the nearest emergency room.';
    } else if (mockAnalysis.severity === 'severe') {
      mockAnalysis.general_advice = 'Schedule an appointment with a doctor as soon as possible. Do not delay seeking medical care.';
    } else if (mockAnalysis.severity === 'moderate') {
      mockAnalysis.general_advice = 'Monitor your symptoms and consult a doctor if they persist or worsen. Rest and stay hydrated.';
    } else {
      mockAnalysis.general_advice = 'Rest well, stay hydrated, and monitor your symptoms. Consult a doctor if symptoms persist beyond 2-3 days.';
    }
    
    return mockAnalysis;
    
  } catch (error) {
    console.error('Symptom Analysis Error:', error);
    throw new Error('Failed to analyze symptoms. Please try again.');
  }
};

export const recommendDoctors = async (criteria) => {
  try {
    // MOCK RESPONSE - Replace with actual AI recommendation
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      recommendations: [
        {
          doctorId: '1',
          matchScore: 95,
          reasoning: 'Highly experienced specialist with excellent patient reviews and convenient location.'
        },
        {
          doctorId: '2',
          matchScore: 88,
          reasoning: 'Specialist with good availability and fits within your budget range.'
        }
      ]
    };
    
  } catch (error) {
    console.error('Doctor Recommendation Error:', error);
    throw new Error('Failed to get recommendations. Please try again.');
  }
};

// ============================================
// REAL API INTEGRATION (Commented out for now)
// ============================================
// Uncomment and configure when you have API keys

/*
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Only for demo - use backend in production!
});

export const chatWithAI = async (message, chatHistory = []) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a helpful medical assistant. Provide accurate information but always remind users to consult a doctor."
        },
        ...chatHistory,
        {
          role: "user",
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    });
    
    return response.choices[0].message.content;
  } catch (error) {
    console.error('AI Chat Error:', error);
    throw error;
  }
};

export const analyzeSymptoms = async (symptoms, duration) => {
  try {
    const symptomsText = Array.isArray(symptoms) ? symptoms.join(', ') : symptoms;
    
    const prompt = `
      Analyze these symptoms: ${symptomsText}
      Duration: ${duration}
      
      Provide JSON response with:
      {
        "possible_conditions": [{"name": "", "probability": 0, "description": ""}],
        "severity": "mild|moderate|severe|emergency",
        "recommended_specialist": "",
        "immediate_action_required": boolean,
        "general_advice": "",
        "disclaimer": "This is not a medical diagnosis. Please consult a healthcare professional."
      }
    `;
    
    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" }
    });
    
    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Symptom Analysis Error:', error);
    throw error;
  }
};
*/
