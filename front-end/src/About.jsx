import React from 'react';
import { Brain, FileText, Lock, BarChart2, Smartphone, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  { icon: <Brain className="h-8 w-8 text-purple-600" />, title: "AI Prediction", desc: "Advanced machine learning models for accurate Alzheimer’s risk assessment." },
  { icon: <FileText className="h-8 w-8 text-purple-600" />, title: "PDF Reports", desc: "Generate downloadable and printable prediction reports instantly." },
  { icon: <Lock className="h-8 w-8 text-purple-600" />, title: "Secure Login", desc: "User authentication powered by Supabase for secure access." },
  { icon: <BarChart2 className="h-8 w-8 text-purple-600" />, title: "Visual Analytics", desc: "Charts and graphs to understand input patterns and predictions." },
  { icon: <Smartphone className="h-8 w-8 text-purple-600" />, title: "Responsive Design", desc: "Mobile-friendly UI for a seamless experience across devices." },
  { icon: <Bot className="h-8 w-8 text-purple-600" />, title: "AI Chatbot", desc: "Smart assistant to guide users through the platform." },
];

const techStack = [
  {
    name: "React + Tailwind CSS",
    image: "https://cdn.worldvectorlogo.com/logos/react-2.svg",
  },
  {
    name: "Node.js + Express",
    image: "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg",
  },
  {
    name: "Python (Scikit-learn/TensorFlow)",
    image: "https://cdn.worldvectorlogo.com/logos/python-5.svg",
  },
  {
    name: "MongoDB",
    image: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg",
  },
  {
    name: "Supabase",
    image: "https://seeklogo.com/images/S/supabase-logo-DCC676FFE2-seeklogo.com.png",
  },
  {
    name: "Vercel & Render",
    image: "https://assets.vercel.com/image/upload/front/favicon/vercel/favicon.ico",
  },
];

const galleryImages = [
  {
    src: "",
    alt: "Dashboard Screenshot"
  },
  {
    src: "https://i.imgur.com/G5a2F3Y.png",
    alt: "Prediction Form Screenshot"
  },
  {
    src: "https://i.imgur.com/mO2GJpj.png",
    alt: "Chart Visuals Screenshot"
  },
  {
    src: "https://i.imgur.com/A7sYkHZ.png",
    alt: "PDF Report Screenshot"
  },
];

export default function About() {
  return (
    <div className="text-gray-800">
      {/* Project Overview */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold text-purple-700 mb-4">About the Project</h2>
            <p className="text-lg leading-relaxed">
              Alzheimer's Disease is a progressive neurological disorder that severely affects memory and cognitive ability. Our AI-powered prediction platform aims to assist early diagnosis using data-driven methods, improving the chances for better care and intervention.
            </p>
          </div>
          <div>
            <img src="https://cdn.pixabay.com/photo/2024/01/29/22/47/ai-generated-8540912_1280.jpg" alt="AI in healthcare" className="w-full rounded-xl shadow-lg" />
            
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-purple-700">How It Works</h2>
        </div>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {['Collects user data', 'AI model processes input', 'Prediction + report generation'].map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.3 }}
              className="bg-gray-100 p-6 rounded-2xl shadow-md text-center"
            >
              <p className="text-xl font-semibold text-purple-600 mb-2">Step {index + 1}</p>
              <p>{step}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-gray-50">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-purple-700">Key Features</h2>
        </div>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition duration-300"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-16 bg-white">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-purple-700">Technology Stack</h2>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto px-6">
          {techStack.map((tech, idx) => (
            <div key={idx} className="flex items-center space-x-4 bg-gray-100 p-4 rounded-xl shadow">
              <img src={tech.image} alt={tech.name} className="h-10 w-10 object-contain" />
              <p className="text-gray-800 font-medium">{tech.name}</p>
            </div>
          ))}
        </div>
      </section>

     

      {/* Impact & Future Scope */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-purple-700 mb-4 text-center">Impact & Future Scope</h2>
          <p className="text-lg text-gray-700 text-center">
            This tool has the potential to reduce delayed diagnosis in under-resourced areas. In the future, we aim to integrate brain scan (MRI) data, multilingual support, and connect users with health professionals.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Support or Want to Collaborate?</h2>
          <p className="mb-4">Email us at <a href="mailto:support@alz-ai.com" className="underline">support@alz-ai.com</a></p>
          <p>Follow us on <a href="#" className="underline">LinkedIn</a> | <a href="#" className="underline">GitHub</a></p>
        </div>
      </section>
    </div>
  );
}
