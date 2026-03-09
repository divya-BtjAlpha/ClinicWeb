import React, { useState, useRef, useEffect } from 'react';
import { FaRobot, FaUser, FaPaperPlane, FaTimes, FaMicrophone, FaVolumeUp, FaDownload, FaStar, FaLightbulb, FaBrain } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { chatWithAI } from '../services/aiService';

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! 👋 I\'m your AI medical assistant powered by advanced AI. How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [typingText, setTypingText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
    
    // Generate smart suggestions based on last message
    if (messages.length > 1) {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage.role === 'assistant') {
        generateSuggestions(lastMessage.content);
      }
    }
  }, [messages]);
  
  const generateSuggestions = (lastResponse) => {
    const lowerResponse = lastResponse.toLowerCase();
    let newSuggestions = [];
    
    if (lowerResponse.includes('appointment') || lowerResponse.includes('book')) {
      newSuggestions = ['Find a doctor', 'Check availability', 'Emergency contact'];
    } else if (lowerResponse.includes('symptom')) {
      newSuggestions = ['Common symptoms', 'Find specialist', 'Health tips'];
    } else if (lowerResponse.includes('doctor')) {
      newSuggestions = ['Book appointment', 'View ratings', 'Check fees'];
    } else {
      newSuggestions = ['Book appointment', 'Find doctor', 'Health info', 'Contact support'];
    }
    
    setSuggestions(newSuggestions.slice(0, 3));
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);
    setSuggestions([]);

    try {
      // Show typing indicator
      setTypingText('AI is thinking...');
      
      const aiResponse = await chatWithAI(inputMessage, messages.slice(-10));

      // Simulate typing effect
      setTypingText('');
      
      const assistantMessage = {
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
      setTypingText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Voice Input Handler
  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice recognition is not supported in your browser. Please try Chrome.');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInputMessage(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Text to Speech
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 1;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech is not supported in your browser.');
    }
  };

  // Export Chat
  const exportChat = () => {
    const chatText = messages.map(msg => 
      `[${msg.timestamp.toLocaleTimeString()}] ${msg.role === 'user' ? 'You' : 'AI Assistant'}: ${msg.content}`
    ).join('\n\n');
    
    const blob = new Blob([chatText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `health-chat-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const quickActions = [
    { icon: '🏥', text: 'Book appointment', color: 'from-blue-500 to-blue-600' },
    { icon: '🩺', text: 'Check symptoms', color: 'from-green-500 to-green-600' },
    { icon: '👨‍⚕️', text: 'Find a doctor', color: 'from-purple-500 to-purple-600' },
    { icon: '💊', text: 'Medicine info', color: 'from-pink-500 to-pink-600' }
  ];

  const handleQuickAction = (action) => {
    setInputMessage(action);
  };

  return (
    <>
      {/* Floating Chat Button with Particle Effect */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white rounded-full shadow-2xl z-[9999] flex items-center justify-center group relative overflow-hidden"
          aria-label="Open AI Assistant"
          style={{ position: 'fixed' }}
        >
          {/* Animated background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-[#3BC3A3] to-[#10B981]"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
          
          <FaRobot className="text-2xl relative z-10 animate-pulse" />
          
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold z-10"
          >
            AI
          </motion.span>

          {/* Sparkle effect */}
          <motion.div
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute top-2 right-2"
          >
            <FaStar className="text-yellow-300 text-xs" />
          </motion.div>
        </motion.button>
      )}

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl z-[9999] flex flex-col overflow-hidden border-2 border-[#10B981]"
            style={{ position: 'fixed' }}
          >
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white p-4 flex items-center justify-between relative overflow-hidden">
            {/* Animated background pattern */}
            <motion.div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}
              animate={{ x: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            />
            
            <div className="flex items-center gap-3 relative z-10">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
              >
                <FaBrain className="text-xl" />
              </motion.div>
              <div>
                <h3 className="font-bold flex items-center gap-2">
                  Advanced AI Assistant
                  <motion.span
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <FaStar className="text-xs text-yellow-300" />
                  </motion.span>
                </h3>
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-2 h-2 bg-green-300 rounded-full"
                  />
                  <p className="text-xs text-green-100 flex items-center gap-1">
                    <FaBrain className="text-xs" />
                    AI Powered • Online 24/7
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 relative z-10">
              <button
                onClick={exportChat}
                className="hover:bg-white/20 p-2 rounded-lg transition-colors"
                title="Export Chat"
              >
                <FaDownload className="text-sm" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/20 p-2 rounded-lg transition-colors"
                aria-label="Close chat"
              >
                <FaTimes />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.role === 'user' 
                    ? 'bg-[#10B981] text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {message.role === 'user' ? <FaUser className="text-sm" /> : <FaRobot className="text-sm" />}
                </div>
                <div className={`max-w-[75%] p-3 rounded-2xl ${
                  message.role === 'user'
                    ? 'bg-[#10B981] text-white'
                    : 'bg-white text-gray-800 shadow-sm'
                }`}>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs opacity-70">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    {message.role === 'assistant' && (
                      <button
                        onClick={() => speakText(message.content)}
                        className="ml-2 p-1 hover:bg-gray-200 rounded transition-colors"
                        title="Listen to response"
                      >
                        <FaVolumeUp className={`text-xs ${isSpeaking ? 'text-[#10B981] animate-pulse' : 'text-gray-600'}`} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] rounded-full flex items-center justify-center">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                    <FaBrain className="text-sm text-white" />
                  </motion.div>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-2xl shadow-sm">
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                      className="w-2 h-2 bg-[#10B981] rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 bg-[#3BC3A3] rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      className="w-2 h-2 bg-blue-500 rounded-full"
                    />
                    <span className="text-xs text-gray-600 ml-2 font-medium">
                      {typingText || 'AI is analyzing...'}
                    </span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions (Show only for first message) */}
          {messages.length === 1 && (
            <div className="p-3 bg-gradient-to-r from-green-50 to-blue-50 border-t border-gray-200">
              <p className="text-xs text-gray-700 mb-3 font-bold flex items-center gap-2">
                <FaLightbulb className="text-yellow-500" />
                Suggested Actions:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((action, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleQuickAction(action.text)}
                    className={`text-xs px-3 py-2.5 bg-gradient-to-r ${action.color} text-white rounded-lg hover:shadow-lg transition-all font-medium flex items-center justify-center gap-2`}
                  >
                    <span>{action.icon}</span>
                    <span>{action.text}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          )}
          
          {/* Smart Suggestions */}
          {suggestions.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-blue-50 border-t border-blue-100"
            >
              <p className="text-xs text-blue-700 mb-2 font-semibold flex items-center gap-1">
                <FaLightbulb className="text-yellow-500" />
                You might want to:
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    onClick={() => handleQuickAction(suggestion)}
                    className="text-xs px-3 py-1.5 bg-white text-blue-600 rounded-full hover:bg-blue-100 transition-colors font-medium shadow-sm"
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex gap-2 mb-2">
              {/* Voice Input Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleVoiceInput}
                disabled={isLoading || isListening}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  isListening 
                    ? 'bg-red-500 text-white animate-pulse' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                } disabled:opacity-50`}
                title="Voice input"
              >
                <FaMicrophone className="text-sm" />
              </motion.button>

              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={isListening ? "Listening..." : "Type your message..."}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-[#10B981] text-sm"
                disabled={isLoading || isListening}
              />
              
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleSendMessage}
                disabled={isLoading || !inputMessage.trim() || isListening}
                className="w-10 h-10 bg-gradient-to-r from-[#10B981] to-[#3BC3A3] text-white rounded-full flex items-center justify-center hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <FaPaperPlane className="text-sm" />
              </motion.button>
            </div>
            <p className="text-xs text-gray-500 text-center flex items-center justify-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <FaBrain className="text-[#10B981]" />
              </motion.div>
              Powered by Advanced AI • Voice Enabled • 24/7 Available
            </p>
          </div>
        </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatbot;
