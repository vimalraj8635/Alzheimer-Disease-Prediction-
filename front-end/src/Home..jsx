import React, { useState } from "react";
import { 
  Brain, 
  Database, 
  Lock, 
  BarChart2, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronUp,
  Mail,
  Phone,
  MapPin
} from "lucide-react";

function Home() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeAccordion, setActiveAccordion] = useState(null);
    const [activeTab, setActiveTab] = useState('overview');

    const faqs = [
        {
            question: "How accurate is the AI prediction system?",
            answer: "Our AI system has achieved an accuracy rate of over 90% in clinical trials, using state-of-the-art deep learning algorithms and validated datasets."
        },
        {
            question: "Is my medical data secure?",
            answer: "Yes, we implement industry-standard encryption and comply with HIPAA regulations. Your data is stored securely and only accessible to authorized personnel."
        },
        {
            question: "How long does it take to get results?",
            answer: "The AI analysis typically takes 2-3 minutes to process brain scan images and generate comprehensive results."
        }
    ];

    const testimonials = [
        {
            name: "Dr. Sarah Johnson",
            role: "Neurologist",
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300",
            quote: "This tool has revolutionized how we approach early Alzheimer's detection."
        },
        {
            name: "Dr. Michael Chen",
            role: "Research Scientist",
            image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300",
            quote: "The accuracy and speed of diagnosis have improved significantly with this system."
        },
        {
            name: "Dr. Emily Williams",
            role: "Clinical Director",
            image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300",
            quote: "An invaluable tool for both research and clinical practice."
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Sticky Navigation */}
            <nav className="sticky top-0 bg-white shadow-md z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <Brain className="h-8 w-8 text-blue-600" />
                            <span className="ml-2 text-xl font-bold text-gray-900">AlzPredict</span>
                        </div>
                        
                        {/* Desktop Navigation */}
                        <div className="hidden md:flex space-x-8">
                            <a href="#overview" className="text-gray-600 hover:text-blue-600 transition-colors">Overview</a>
                            <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
                            <a href="#testimonials" className="text-gray-600 hover:text-blue-600 transition-colors">Testimonials</a>
                            <a href="#faq" className="text-gray-600 hover:text-blue-600 transition-colors">FAQ</a>
                            <a href="#contact" className="text-gray-600 hover:text-blue-600 transition-colors">Contact</a>
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-gray-600 hover:text-gray-900"
                            >
                                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            <a href="#overview" className="block px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Overview</a>
                            <a href="#features" className="block px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Features</a>
                            <a href="#testimonials" className="block px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Testimonials</a>
                            <a href="#faq" className="block px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-md">FAQ</a>
                            <a href="#contact" className="block px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-md">Contact</a>
                        </div>
                    </div>
                )}
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Hero Section with Parallax Effect */}
                <section className="relative h-[600px] mb-20 rounded-xl overflow-hidden">
                    <div 
                        className="absolute inset-0 bg-cover bg-center bg-fixed"
                        style={{
                            backgroundImage: "url('https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1920')",
                        }}
                    >
                        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                    </div>
                    <div className="relative h-full flex flex-col justify-center items-center text-white text-center px-4">
                        <Brain className="w-24 h-24 text-blue-400 mb-6" />
                        <h1 className="text-5xl font-bold mb-6">
                            Alzheimer's Disease Prediction System
                        </h1>
                        <p className="text-xl max-w-2xl mb-8">
                            Leveraging AI for Early Detection of Alzheimer's Disease with Secure Authentication and Interactive Visualization.
                        </p>
                        <div className="flex space-x-4">
                            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition-colors">
                                Get Started
                            </button>
                            <button className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-3 rounded-lg transition-colors">
                                Learn More
                            </button>
                        </div>
                    </div>
                </section>

                {/* Tabs Section */}
                <section className="mb-20">
                    <div className="flex border-b border-gray-200">
                        <button
                            className={`px-6 py-3 ${activeTab === 'overview' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
                            onClick={() => setActiveTab('overview')}
                        >
                            Overview
                        </button>
                        <button
                            className={`px-6 py-3 ${activeTab === 'technology' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
                            onClick={() => setActiveTab('technology')}
                        >
                            Technology
                        </button>
                        <button
                            className={`px-6 py-3 ${activeTab === 'benefits' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
                            onClick={() => setActiveTab('benefits')}
                        >
                            Benefits
                        </button>
                    </div>
                    <div className="py-6">
                        {activeTab === 'overview' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                <div>
                                    <h3 className="text-2xl font-bold mb-4">Advanced AI Analysis</h3>
                                    <p className="text-gray-600">
                                        Our system uses state-of-the-art deep learning algorithms to analyze brain scan images with high accuracy. The platform combines multiple AI models to provide comprehensive analysis and early detection capabilities.
                                    </p>
                                </div>
                                <img
                                    src="https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&q=80&w=800"
                                    alt="AI Analysis"
                                    className="rounded-lg shadow-lg"
                                />
                            </div>
                        )}
                        {activeTab === 'technology' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                <img
                                    src="https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&q=80&w=800"
                                    alt="Technology Stack"
                                    className="rounded-lg shadow-lg"
                                />
                                <div>
                                    <h3 className="text-2xl font-bold mb-4">Cutting-edge Stack</h3>
                                    <p className="text-gray-600">
                                        Built with React for the frontend, Flask for AI processing, and secured by Supabase authentication. Our technology stack ensures fast, reliable, and secure processing of medical data.
                                    </p>
                                </div>
                            </div>
                        )}
                        {activeTab === 'benefits' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                <div>
                                    <h3 className="text-2xl font-bold mb-4">Key Benefits</h3>
                                    <ul className="space-y-4 text-gray-600">
                                        <li>• Early detection of Alzheimer's disease</li>
                                        <li>• Reduced diagnosis time</li>
                                        <li>• Higher accuracy through AI</li>
                                        <li>• Secure data handling</li>
                                        <li>• Real-time results and visualization</li>
                                    </ul>
                                </div>
                                <img
                                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800"
                                    alt="Benefits"
                                    className="rounded-lg shadow-lg"
                                />
                            </div>
                        )}
                    </div>
                </section>

                {/* Features Grid */}
                <section id="features" className="mb-20">
                    <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { icon: <BarChart2 className="w-12 h-12 text-green-500" />, title: "AI-Powered Prediction", description: "Analyze brain scans using CNN for accurate predictions." },
                            { icon: <MessageCircle className="w-12 h-12 text-purple-500" />, title: "AI Chatbot", description: "Instant support for user queries with an interactive chatbot." },
                            { icon: <Lock className="w-12 h-12 text-red-500" />, title: "Secure Authentication", description: "Supabase integration ensures user data security." },
                            { icon: <Database className="w-12 h-12 text-yellow-500" />, title: "Data Management", description: "Efficiently store and retrieve data using MongoDB." },
                            { icon: <BarChart2 className="w-12 h-12 text-blue-500" />, title: "Dynamic Visualization", description: "Real-time charts for better understanding of results." },
                            { icon: <Brain className="w-12 h-12 text-indigo-500" />, title: "Neural Network Analysis", description: "Deep learning models for accurate disease prediction." }
                        ].map((feature, index) => (
                            <div 
                                key={index}
                                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                            >
                                <div className="mb-4">{feature.icon}</div>
                                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Testimonials */}
                <section id="testimonials" className="mb-20">
                    <h2 className="text-3xl font-bold text-center mb-12">What Experts Say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                                <div className="flex items-center mb-4">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-16 h-16 rounded-full object-cover"
                                    />
                                    <div className="ml-4">
                                        <h4 className="font-semibold">{testimonial.name}</h4>
                                        <p className="text-gray-600">{testimonial.role}</p>
                                    </div>
                                </div>
                                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* FAQ Accordion */}
                <section id="faq" className="mb-20">
                    <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
                    <div className="max-w-3xl mx-auto">
                        {faqs.map((faq, index) => (
                            <div key={index} className="mb-4">
                                <button
                                    className="w-full bg-white p-4 rounded-lg shadow-md flex justify-between items-center"
                                    onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
                                >
                                    <span className="font-semibold">{faq.question}</span>
                                    {activeAccordion === index ? (
                                        <ChevronUp className="w-5 h-5 text-gray-600" />
                                    ) : (
                                        <ChevronDown className="w-5 h-5 text-gray-600" />
                                    )}
                                </button>
                                {activeAccordion === index && (
                                    <div className="bg-white mt-2 p-4 rounded-lg shadow-md">
                                        <p className="text-gray-600">{faq.answer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="mb-20">
                    <h2 className="text-3xl font-bold text-center mb-12">Get in Touch</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-6 rounded-xl shadow-lg">
                            <form className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                    <textarea
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        rows={4}
                                        placeholder="Your message"
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-lg">
                            <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <Mail className="w-6 h-6 text-blue-600 mr-3" />
                                    <span>contact@alzpredict.com</span>
                                </div>
                                <div className="flex items-center">
                                    <Phone className="w-6 h-6 text-blue-600 mr-3" />
                                    <span>+91 8072333639</span>
                                </div>
                                <div className="flex items-center">
                                    <MapPin className="w-6 h-6 text-blue-600 mr-3" />
                                    <span>123 Medical Center Drive, Suite 100<br />San Francisco, CA 94143</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <h4 className="text-lg font-semibold mb-4">About Us</h4>
                            <p className="text-gray-400">
                                Leading the way in AI-powered Alzheimer's detection and diagnosis support.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#overview" className="hover:text-white">Overview</a></li>
                                <li><a href="#features" className="hover:text-white">Features</a></li>
                                <li><a href="#testimonials" className="hover:text-white">Testimonials</a></li>
                                <li><a href="#faq" className="hover:text-white">FAQ</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">Legal</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                                <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4">Connect</h4>
                            <ul className="space-y-2 text-gray-400">
                                <li><a href="#" className="hover:text-white">Twitter</a></li>
                                <li><a href="#" className="hover:text-white">LinkedIn</a></li>
                                <li><a href="#" className="hover:text-white">Facebook</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
                        <p>&copy; 2025 AlzPredict. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Home;