import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import {
  MessageCircle,
  Send,
  Loader2,
  Sparkles,
  Settings,
  Trash2,
  Download,
  Copy,
  RefreshCcw,
  Paperclip,
  X,
  FileText,
  ImageIcon
} from 'lucide-react';

// API Key is now handled by the backend for security and stability
const BACKEND_URL = 'http://127.0.0.1:5000';

function GeminiAIComponent() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState('default'); // default, creative, professional
  const [showSettings, setShowSettings] = useState(false);
  const messagesEndRef = useRef(null);
  const [typing, setTyping] = useState(false);
  const [attachedFile, setAttachedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [cooldown, setCooldown] = useState(0);
  const fileInputRef = useRef(null);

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

  useEffect(() => {
    let timer;
    if (cooldown > 0) {
      timer = setInterval(() => {
        setCooldown(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [cooldown]);

  const compressImage = async (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Max dimensions
          const MAX_WIDTH = 800;
          const MAX_HEIGHT = 800;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          canvas.toBlob((blob) => {
            const compressedFile = new File([blob], file.name, {
              type: 'image/jpeg',
              lastModified: Date.now(),
            });
            resolve(compressedFile);
          }, 'image/jpeg', 0.7); // 70% quality
        };
      };
    });
  };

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

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAttachedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFilePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAttachment = () => {
    setAttachedFile(null);
    setFilePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if ((!input.trim() && !attachedFile) || loading) return;

    const userMessage = input.trim();
    let currentFile = attachedFile;
    const currentPreview = filePreview;

    if (currentFile && currentFile.type.startsWith('image/')) {
        setLoading(true); // Show local compression loading
        currentFile = await compressImage(currentFile);
    }

    setInput('');
    removeAttachment();

    setMessages(prev => [...prev, { 
      role: 'user', 
      content: userMessage, 
      attachment: currentPreview,
      attachmentType: currentFile?.type
    }]);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('message', userMessage || 'Please analyze this report.');
      if (currentFile) {
        formData.append('file', currentFile);
      }

      const res = await axios.post(`${BACKEND_URL}/api/analyze-report`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 30000, // 30 second timeout
      });

      if (res.data.text) {
        await simulateTyping(res.data.text);
      } else {
        throw new Error('Malformed response from server');
      }
    } catch (error) {
      console.error('Error Details:', error);
      let errorMessage = 'I encountered an error analyzing the report.';
      
      if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
        if (error.response.status === 429) {
          setCooldown(60);
          errorMessage = "AI Quota temporary limit reached. Please wait 60s for the reset.";
        }
      } else if (error.code === 'ECONNABORTED') {
        errorMessage = "The request timed out. The server might be busy or the file too large.";
      } else if (error.message === 'Network Error') {
        errorMessage = `Could not connect to the AI server at ${BACKEND_URL}. Please ensure the backend is running.`;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `I apologize, but I encountered an error: ${errorMessage}`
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
                {message.attachment && (
                  <div className="mb-2 max-w-sm rounded-lg overflow-hidden border border-gray-100 shadow-sm bg-gray-50 p-1">
                    {message.attachmentType?.startsWith('image/') ? (
                      <img src={message.attachment} alt="Attachment" className="max-h-60 rounded-md object-contain mx-auto" />
                    ) : (
                      <div className="flex items-center gap-2 p-3 bg-white rounded-md">
                        <FileText className="text-blue-500" size={24} />
                        <span className="text-sm font-medium text-gray-700 truncate max-w-[200px]">Medical Report (PDF/Doc)</span>
                      </div>
                    )}
                  </div>
                )}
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

        {/* Input Form with Attachment Preview */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 bg-white">
          {filePreview && (
            <div className="mb-3 flex items-center gap-3 p-2 bg-gray-50 rounded-xl animate-slideIn relative group border border-gray-200">
              <div className="relative">
                {attachedFile?.type.startsWith('image/') ? (
                  <img src={filePreview} alt="Preview" className="w-16 h-16 object-cover rounded-lg shadow-sm" />
                ) : (
                  <div className="w-16 h-16 bg-blue-100 flex items-center justify-center rounded-lg">
                    <FileText size={32} className="text-blue-600" />
                  </div>
                )}
                <button
                  type="button"
                  onClick={removeAttachment}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-100 shadow-md hover:bg-red-600 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-gray-700 truncate">{attachedFile?.name}</p>
                <p className="text-xs text-gray-500 uppercase">{(attachedFile?.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
          )}
          
          <div className="flex gap-2 items-center">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-3 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-300"
              title="Attach report"
            >
              <Paperclip size={24} />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*,application/pdf"
            />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={cooldown > 0 ? `API Cooldown: ${cooldown}s` : (attachedFile ? "Ask a question about this report..." : "Type your message...")}
              className="flex-1 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 bg-gray-50 focus:bg-white"
              disabled={loading || cooldown > 0}
            />
            <button
              type="submit"
              disabled={loading || cooldown > 0 || (!input.trim() && !attachedFile)}
              className={`p-3 rounded-xl flex items-center justify-center min-w-[50px] ${loading || cooldown > 0 || (!input.trim() && !attachedFile)
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : `${themes[theme]} hover:scale-105 active:scale-95 shadow-md`
                } text-white transition-all duration-300`}
            >
              {loading ? (
                <Loader2 className="animate-spin" size={24} />
              ) : (
                cooldown > 0 ? (
                  <span className="text-xs font-bold">{cooldown}s</span>
                ) : (
                  <Send size={24} />
                )
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default GeminiAIComponent;