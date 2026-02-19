import React, { useState, useEffect, useRef } from 'react';
import { Send, ArrowLeft, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import UserNavbar from './Usernavbar';
import UserSidebar from './usersidebar';
import axios from 'axios';
import '../cssonly/chatwithaipage.css';

const ChatWithAI = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI Doctor Assistant. I'm here to answer your pregnancy-related questions and provide personalized guidance based on your health information. How can I help you today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('chat-ai');
  const [userData, setUserData] = useState(null);
  const messagesEndRef = useRef(null);

  // Get user data from localStorage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        setUserData(user);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }

    // Scroll to bottom when messages update
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message to chat
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Call backend API to get AI response
      const response = await axios.post('http://localhost:5000/api/chat-with-ai', {
        message: inputValue,
        userContext: {
          userId: userData?.id,
          name: userData?.name,
          lmc: userData?.lmc,
          trimester: userData?.trimester,
          medicalHistory: userData?.medicalHistory
        }
      });

      const aiMessage = {
        id: messages.length + 2,
        text: response.data.response,
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      // Fallback message if API fails
      const errorMessage = {
        id: messages.length + 2,
        text: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-with-ai-page">
      <UserNavbar />
      <div className="chat-with-ai-container">
        <UserSidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
        />
        
        <main className="chat-with-ai-main">
          <div className="chat-with-ai-header">
            <div className="chat-with-ai-title-section">
              <h1>Chat with AI Doctor</h1>
              <p>Get personalized medical guidance powered by AI</p>
            </div>
          </div>

          <div className="chat-with-ai-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chat-with-ai-message ${message.sender === 'user' ? 'user-message' : 'ai-message'}`}
              >
                <div className={`message-content ${message.sender}`}>
                  <p>{message.text}</p>
                  <span className="message-time">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="chat-with-ai-message ai-message">
                <div className="message-content ai loading">
                  <Loader className="spinner" size={20} />
                  <span>Doctor is thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-with-ai-input-form" onSubmit={handleSendMessage}>
            <input
              type="text"
              placeholder="Ask me anything about your pregnancy..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
              className="chat-with-ai-input"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="chat-with-ai-send-btn"
            >
              <Send size={20} />
            </button>
          </form>

          <div className="chat-with-ai-disclaimer">
            <p>⚠️ Note: This AI assistant provides educational information and is not a replacement for professional medical advice. Always consult with your healthcare provider for diagnosis and treatment.</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ChatWithAI;
