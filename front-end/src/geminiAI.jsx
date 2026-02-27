import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  MessageCircle,
  Send,
  Loader2,
  Sparkles,
  Settings,
  Trash2,
  Download,
  Copy,
  RefreshCcw
} from 'lucide-react';

const genAI = new GoogleGenerativeAI('AIzaSyCB1hz1KHIBKcbU124cbDQuXk5AIFfHy2U');

function GeminiAIComponent() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState('default'); // default, creative, professional
  const [showSettings, setShowSettings] = useState(false);
  const messagesEndRef = useRef(null);
  const [typing, setTyping] = useState(false);

  const themes = {
    default: 'bg-blue-600',
    creative: 'bg-purple-600',
    professional: 'bg-gray-800'
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateTyping = async (text) => {
    setTyping(true);
    let displayedText = '';
    const newMessage = { role: 'assistant', content: '' };
    setMessages(prev => [...prev, newMessage]);

    for (let i = 0; i < text.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 20));
      displayedText += text[i];
      setMessages(prev => [
        ...prev.slice(0, -1),
        { ...newMessage, content: displayedText }
      ]);
    }
    setTyping(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
      const result = await model.generateContent(userMessage);
      const response = await result.response;
      const text = response.text();

      await simulateTyping(text);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'I apologize, but I encountered an error. Please try again.'
      }]);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (content) => {
    navigator.clipboard.writeText(content);
  };

  const clearChat = () => {
    setMessages([]);
  };

  const downloadChat = () => {
    const content = messages
      .map(m => `${m.role}: ${m.content}`)
      .join('\n\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chat-history.txt';
    a.click();
  };

  return (
    <div className="p-4 min-h-screen bg-gray-100">
      <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:shadow-2xl">
        {/* Header */}
        <div className={`${themes[theme]} p-4 flex items-center justify-between transition-colors duration-300`}>
          <div className="flex items-center gap-2">
            <MessageCircle className="text-white animate-pulse" size={24} />
            <h1 className="text-xl font-semibold text-white flex items-center gap-2">
              AlzPredict AI
              <Sparkles className="animate-spin-slow" size={20} />
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="text-white hover:rotate-90 transition-transform duration-300"
            >
              <Settings size={20} />
            </button>
            <button
              onClick={clearChat}
              className="text-white hover:scale-110 transition-transform duration-300"
            >
              <Trash2 size={20} />
            </button>
            <button
              onClick={downloadChat}
              className="text-white hover:scale-110 transition-transform duration-300"
            >
              <Download size={20} />
            </button>
          </div>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="p-4 bg-gray-50 border-b border-gray-200 animate-slideDown">
            <div className="flex items-center gap-4">
              <span className="font-medium">Theme:</span>
              {Object.keys(themes).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`px-3 py-1 rounded-full ${theme === t ? themes[t] + ' text-white' : 'bg-gray-200'
                    } transition-colors duration-300`}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Messages Container */}
        <div className="h-[500px] overflow-y-auto p-4 flex flex-col gap-4 bg-gray-50">
          {messages.length === 0 && (
            <div className="text-center text-gray-500 mt-8 animate-pulse">
              Start a conversation with Gemini AI ✨
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-slideIn`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-2xl group relative ${message.role === 'user'
                  ? `${themes[theme]} text-white`
                  : 'bg-white border border-gray-200 text-gray-800'
                  } shadow-md hover:shadow-lg transition-all duration-300`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                {message.content && (
                  <button
                    onClick={() => copyToClipboard(message.content)}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Copy size={16} className="text-gray-500 hover:text-gray-700" />
                  </button>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start animate-slideIn">
              <div className="bg-white border border-gray-200 p-4 rounded-2xl shadow-md">
                <Loader2 className="animate-spin text-gray-500" size={24} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 bg-white">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 ${loading || !input.trim()
                ? 'bg-gray-300 cursor-not-allowed'
                : `${themes[theme]} hover:scale-105`
                } text-white transition-all duration-300`}
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <Send size={20} />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default GeminiAIComponent;