import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { medicalResponses } from '../data/medicalData';

const DemoAIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: 'Hello! I am your AI Medical Clinic Assistant. I can help answer general health questions and provide educational information. Please remember that I cannot provide medical diagnoses or prescriptions. How can I help you today?'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const findBestResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    
    for (const item of medicalResponses) {
      if (item.keywords.some(keyword => lowerQuery.includes(keyword))) {
        return item.response;
      }
    }
    
    return {
      understanding: "I understand you have a health-related question.",
      information: "I'm designed to provide general health information on common topics like headaches, fever, cold, flu, allergies, stomach pain, back pain, stress, and sleep issues.",
      causes: "Please try asking about one of these specific topics for detailed information.",
      tips: "If you have a specific symptom or concern, feel free to describe it and I'll do my best to help.",
      videos: [],
      disclaimer: "This information is for educational purposes only. Please consult a qualified doctor or visit the clinic for proper diagnosis and treatment."
    };
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setMessages(prev => [...prev, { type: 'user', content: userMessage }]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const response = findBestResponse(userMessage);
      setMessages(prev => [...prev, { type: 'bot', content: response }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const formatResponse = (response) => {
    return (
      <div className="text-left space-y-4">
        <div className="mb-3">
          <h4 className="text-[#11998e] font-semibold text-sm mb-2">Understanding Your Concern:</h4>
          <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{response.understanding}</p>
        </div>

        <div className="mb-3">
          <h4 className="text-[#11998e] font-semibold text-sm mb-2">Health Information:</h4>
          <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{response.information}</p>
        </div>

        <div className="mb-3">
          <h4 className="text-[#11998e] font-semibold text-sm mb-2">Possible Causes:</h4>
          <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{response.causes}</p>
        </div>

        <div className="mb-3">
          <h4 className="text-[#11998e] font-semibold text-sm mb-2">Basic Care Tips:</h4>
          <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{response.tips}</p>
        </div>

        {response.videos && response.videos.length > 0 && (
          <div className="mb-3">
            <h4 className="text-[#11998e] font-semibold text-sm mb-2">Recommended YouTube Videos:</h4>
            <div className="flex flex-col gap-3">
              {response.videos.map((video, index) => (
                <div key={index} className="flex gap-3 p-3 bg-gray-50 rounded-lg border-l-4 border-red-500">
                  <div className="w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <a 
                      href={video.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-red-500 font-semibold text-sm block mb-1 hover:underline"
                    >
                      {video.title}
                    </a>
                    <p className="text-gray-600 text-xs m-0">{video.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded-lg">
          <p className="text-yellow-800 text-xs"><strong>Medical Disclaimer:</strong> {response.disclaimer}</p>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Floating Chat Button - Attractive & Professional */}
      {!isOpen && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="fixed bottom-6 right-6 z-[9999]"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="group relative bg-gradient-to-r from-[#11998e] via-[#2ecc71] to-[#38ef7d] text-white border-none rounded-full cursor-pointer shadow-2xl flex items-center gap-3 px-6 py-4 overflow-hidden"
            aria-label="Chat with AI Assistant"
          >
            {/* Animated Background Shine */}
            <motion.div
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
            />
            
            {/* Icon with Pulse Animation */}
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative text-3xl z-10"
            >
              🏥
            </motion.div>
            
            {/* Text Content */}
            <div className="flex flex-col items-start z-10">
              <motion.span 
                className="text-sm font-bold tracking-wide"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                AI Assistant
              </motion.span>
              <span className="text-xs font-medium opacity-90">
                Chat with us 💬
              </span>
            </div>

            {/* Live Indicator */}
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white z-10"
            >
              <motion.div
                animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 bg-red-500 rounded-full"
              />
            </motion.div>

            {/* Sparkle Effects */}
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute top-2 right-8 text-yellow-300 text-xs z-10"
            >
              ✨
            </motion.div>
            <motion.div
              animate={{ 
                rotate: -360,
                scale: [1, 1.3, 1]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-2 left-8 text-yellow-200 text-xs z-10"
            >
              ⚡
            </motion.div>
          </motion.button>

          {/* Floating Message Tooltip */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute bottom-full right-0 mb-3 bg-white text-gray-800 px-4 py-2 rounded-lg shadow-xl whitespace-nowrap"
          >
            <div className="text-sm font-semibold">Need Medical Help? 🩺</div>
            <div className="text-xs text-gray-600">Click to start chatting!</div>
            {/* Tooltip Arrow */}
            <div className="absolute top-full right-8 -mt-1 border-8 border-transparent border-t-white" />
          </motion.div>
        </motion.div>
      )}

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            className="fixed bottom-5 right-5 w-[450px] max-w-[calc(100vw-40px)] h-[calc(100vh-40px)] max-h-[800px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-[9999]"
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-[#11998e] to-[#38ef7d] p-5 flex items-center gap-4 text-white">
              <div className="text-4xl">🏥</div>
              <div className="flex-1">
                <h1 className="text-xl font-semibold mb-1">AI Medical Clinic Assistant</h1>
                <p className="text-sm opacity-90">Your health education companion</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="bg-white/20 text-white border-none w-8 h-8 rounded-full cursor-pointer text-lg flex items-center justify-center hover:bg-white/30 transition-colors"
                aria-label="Close chat"
              >
                ✕
              </button>
            </div>

            {/* Suggested Queries */}
            <div className="bg-gray-50 p-4 border-b border-gray-200">
              <p className="text-xs text-gray-600 mb-2">Try asking about:</p>
              <div className="flex flex-wrap gap-2">
                {['headache', 'fever', 'cold', 'flu', 'allergies', 'stomach pain', 'back pain', 'stress', 'sleep issues'].map((tag) => (
                  <button
                    key={tag}
                    className="bg-white border border-gray-300 px-3 py-1.5 rounded-full text-xs text-gray-700 cursor-pointer hover:bg-[#11998e] hover:text-white hover:border-[#11998e] transition-all"
                    onClick={() => {
                      setInputValue(`I have ${tag}`);
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-5 bg-gray-50">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 mb-5 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${
                    message.type === 'user' ? 'bg-gray-500' : 'bg-gray-200'
                  }`}>
                    {message.type === 'user' ? '👤' : '🏥'}
                  </div>
                  <div className={`max-w-[80%] px-5 py-4 rounded-2xl leading-relaxed ${
                    message.type === 'user' 
                      ? 'bg-[#11998e] text-white rounded-br-sm ml-auto' 
                      : 'bg-white text-gray-800 rounded-bl-sm shadow-md'
                  }`}>
                    {message.type === 'bot' && typeof message.content === 'object' 
                      ? formatResponse(message.content)
                      : <p className="text-sm">{message.content}</p>
                    }
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex gap-3 mb-5">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0 bg-gray-200">
                    🏥
                  </div>
                  <div className="flex items-center gap-2 px-6 py-5 bg-white rounded-2xl rounded-bl-sm shadow-md">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Container */}
            <div className="p-5 bg-white border-t border-gray-200 flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Describe your health concern..."
                className="flex-1 px-5 py-3.5 border-2 border-gray-200 rounded-full text-base outline-none focus:border-[#11998e] transition-colors"
              />
              <button 
                onClick={handleSend} 
                className="bg-gradient-to-br from-[#11998e] to-[#38ef7d] text-white border-none px-8 py-3.5 rounded-full text-base font-semibold cursor-pointer hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all"
              >
                Send
              </button>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-5 py-3 text-center border-t border-gray-200">
              <p className="text-xs text-gray-600 m-0">This AI assistant provides educational information only. Always consult a healthcare professional for medical advice.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default DemoAIChatbot;
