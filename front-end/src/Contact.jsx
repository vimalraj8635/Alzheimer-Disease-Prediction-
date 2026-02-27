import React from "react";
import { Mail, Globe, MapPin, Github, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="min-h-screen bg-white px-4 py-12 md:px-24 lg:px-48">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-extrabold text-blue-500 mb-4">
          Get in Touch
        </h1>
        <p className="text-lg text-gray-700">
          Have questions, feedback, or want to collaborate on Alzheimer's research?
          We're here to help.
        </p>
      </motion.div>

      {/* Contact Form */}
      <motion.form
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="grid gap-6 max-w-xl mx-auto"
      >
        <input
          type="text"
          placeholder="Full Name"
          className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        />
        <input
          type="text"
          placeholder="Subject"
          className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <textarea
          placeholder="Your message..."
          rows="5"
          className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          required
        ></textarea>
        <button
          type="submit"
          className="bg-blue-00 text-white px-6 py-3 rounded-lg hover:bg-green-800 transition shadow-md"
        >
          Send Message
        </button>
      </motion.form>

      {/* Contact Info */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mt-16 max-w-xl mx-auto text-center"
      >
        <h3 className="text-2xl font-semibold text-blue-500 mb-4">Contact Info</h3>
        <p className="text-gray-700 flex items-center justify-center gap-2">
          <Mail className="w-5 h-5" /> support@alz-ai.com
        </p>
        <p className="text-gray-700 flex items-center justify-center gap-2">
          <Globe className="w-5 h-5" /> www.alz-ai.com
        </p>

        {/* Location */}
        <div className="mt-4 text-gray-600 flex items-center justify-center gap-2">
          <MapPin className="w-5 h-5" /> Chennai, India (Remote-friendly)
        </div>
        <p className="text-sm text-gray-500 mt-2">
          We welcome research collaboration and university partnerships.
        </p>
      </motion.div>

      {/* Social Media */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="flex justify-center mt-10 space-x-6"
      >
        <a href="#" className="text-purple-700 hover:text-purple-900">
          <Github className="w-6 h-6" />
        </a>
        <a href="#" className="text-purple-700 hover:text-purple-900">
          <Linkedin className="w-6 h-6" />
        </a>
        <a href="#" className="text-purple-700 hover:text-purple-900">
          <Twitter className="w-6 h-6" />
        </a>
      </motion.div>
    </div>
  );
};

export default Contact;
