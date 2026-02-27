import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./index.css";
import AppContent from "./App";
import GeminiAIComponent from "./geminiAI";
import Home from "./Home.";
import Profile from "./Profile";
import About from "./about";
import Contact from "./Contact";

const Header = () => (
  <header className="bg-blue-500 text-white p-4 shadow-md">
    <nav className="flex justify-around">
      <Link to="/" className="hover:underline">Home</Link>
      <Link to="/appcontent" className="hover:underline">Services</Link>
      <Link to="/geminiai" className="hover:underline">Chat With AI</Link>
      <Link to="/About" className="hover:underline">About</Link>
      <Link to="/Contact" className="hover:underline">Contact</Link>
      <Link to="/Profile" className="hover:underline">Profile</Link>

    </nav>
  </header>
);



const App = () => (
  <Router>
    <Header />
    <main className="max-w-4xl mx-auto mt-4">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="geminiai/" element={<GeminiAIComponent />} />
        <Route path="appcontent/" element={<AppContent />} />
        <Route path="/about" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Profile" element={<Profile />} />
      </Routes>
    </main>
  </Router>
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

export default App;