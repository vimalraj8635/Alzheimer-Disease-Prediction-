import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider, useAuth } from './context/AuthContext';
import "./index.css";
import AppContent from "./App";
import GeminiAIComponent from "./geminiAI";
import Home from "./Home.";
import Profile from "./Profile";
import About from "./about";
import Contact from "./Contact";
import Login from "./Login";

const GOOGLE_CLIENT_ID = "856823092934-74thm2sajkipkia0ei8jfmt1ppgjoeg5.apps.googleusercontent.com";

const Header = () => {
  const { isAuthenticated, logout, user } = useAuth();
  
  return (
    <header className="bg-blue-500 text-white p-4 shadow-md">
      <nav className="flex justify-between items-center max-w-4xl mx-auto">
        <div className="flex space-x-6">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/appcontent" className="hover:underline">Services</Link>
          <Link to="/geminiai" className="hover:underline">Chat With AI</Link>
          <Link to="/About" className="hover:underline">About</Link>
          <Link to="/Contact" className="hover:underline">Contact</Link>
          <Link to="/Profile" className="hover:underline">Profile</Link>
        </div>
        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <>
              {user && <span className="text-sm font-medium">{user.name}</span>}
              <button onClick={logout} className="hover:underline text-sm font-semibold bg-red-500 px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <Link to="/login" className="hover:underline text-sm font-semibold bg-blue-700 px-3 py-1 rounded">Login</Link>
          )}
        </div>
      </nav>
    </header>
  );
};

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const App = () => (
  <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
    <AuthProvider>
      <Router>
        <Header />
        <main className="max-w-4xl mx-auto mt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/geminiai" element={<ProtectedRoute><GeminiAIComponent /></ProtectedRoute>} />
            <Route path="/appcontent" element={<ProtectedRoute><AppContent /></ProtectedRoute>} />
            <Route path="/about" element={<About />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/Profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
  </GoogleOAuthProvider>
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

export default App;