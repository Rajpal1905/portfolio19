import React, { useState, useEffect,useRef } from 'react';
import { Github, Linkedin, Twitter, Mail, ExternalLink, Code, Database, Server, Globe, Zap, Cpu } from 'lucide-react';
import Profile from "../images/profile.jpeg"
import { Footer } from './common/footer';
import { projects } from '../data/projects';

const Portfolio = () => {
  const [typedText, setTypedText] = useState('');

  const aboutRef = useRef(null);


  const [currentRole, setCurrentRole] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });


  
  const roles = [
    "Full Stack Developer",
    "MERN Stack Enthusiast", 
    "JavaScript Developer",
    "Code Architect",
  ];

  // Typing animation effect
  useEffect(() => {
    let timeout;
    const currentText = roles[currentRole];
    
    if (typedText.length < currentText.length) {
      timeout = setTimeout(() => {
        setTypedText(currentText.slice(0, typedText.length + 1));
      }, 100);
    } else {
      timeout = setTimeout(() => {
        setTypedText('');
        setCurrentRole((prev) => (prev + 1) % roles.length);
      }, 2000);
    }

    return () => clearTimeout(timeout);
  }, [typedText, currentRole]);

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      console.log('Form submitted:', formData);
      // Handle form submission here
      setFormData({ name: '', email: '', message: '' });
      alert('Message sent! Thank you for reaching out.');
    } else {
      alert('Please fill in all fields.');
    }
  };

  const handleScrollToAbout = () => {
    aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
  };



  const techStack = [
    { icon: <Database className="w-8 h-8" />, name: "MongoDB" },
    { icon: <Server className="w-8 h-8" />, name: "Express.js" },
    { icon: <Code className="w-8 h-8" />, name: "React" },
    { icon: <Globe className="w-8 h-8" />, name: "Node.js" },
    { icon: <Zap className="w-8 h-8" />, name: "Next.js" },
    { icon: <Cpu className="w-8 h-8" />, name: "TypeScript" },
    { icon: <Database className="w-8 h-8" />, name: "MySQL" },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-teal-900/20"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="text-center z-10 max-w-4xl mx-auto">
          {/* Profile Image */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-48 h-48 rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-teal-500 p-1 animate-spin-slow">
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                  <img 
                    src={Profile} 
                    alt="Profile" 
                    className="w-44 h-44 rounded-full object-cover border-4 border-gray-800"
                  />
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-teal-500/20 rounded-full blur-xl animate-pulse"></div>
            </div>
          </div>

          {/* Name */}
          <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-blue-400 to-teal-400 bg-clip-text text-transparent animate-pulse">
            RAJ PAL
          </h1>

          {/* Typing Animation */}
          <div className="h-16 mb-8">
            <h2 className="text-2xl md:text-4xl font-semibold  text-gray-300">
              {typedText}
              <span className="animate-blink">|</span>
            </h2>
          </div>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Not just building Projects/apps — building experiences that make a difference.
          </p>

          {/* CTA Button */}
          <button 
          onClick={handleScrollToAbout}
          className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold text-lg transition-all duration-300 hover:from-purple-500 hover:to-blue-500 hover:shadow-2xl hover:shadow-purple-500/25 hover:scale-105">
            <span className="relative z-10">Explore My Universe</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300"></div>
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section  ref={aboutRef} className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate Full Stack Developer with an obsession for creating seamless digital experiences. 
                My journey in the MERN ecosystem has led me to build scalable applications that solve real-world problems.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                From crafting pixel-perfect frontends with React to architecting robust backend systems with Node.js and MongoDB, 
                I love turning ideas into reality. Every project is an opportunity to push boundaries and explore new technologies.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me exploring the latest in AI, contributing to open source, 
                or mentoring aspiring developers in their journey to become tech innovators.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 items-center ">
              {techStack.map((tech, index) => (
                <div key={index} className="group">
                  <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 text-center transition-all duration-300 hover:border-purple-500/50 hover:bg-gray-800/50 hover:scale-105">
                    <div className="text-purple-400 mb-3 flex justify-center group-hover:text-blue-400 transition-colors">
                      {tech.icon}
                    </div>
                    <p className="text-sm font-medium text-gray-300">{tech.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group relative">
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden transition-all duration-500 hover:border-blue-500/50 hover:bg-gray-800/50 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/10">
                  <div className="relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <p className="text-sm text-purple-400 mb-6 font-medium">
                      {project.tech}
                    </p>
                    
                    <div className="flex space-x-4">
                      <a 
                        href={project.github}
                        className="flex items-center space-x-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors group/btn"
                      >
                        <Github className="w-4 h-4 group-hover/btn:text-purple-400 transition-colors" />
                        <span className="text-sm">GitHub</span>
                      </a>
                      <a 
                        href={project.live}
                        className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className="text-sm">Live Demo</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-teal-400 to-purple-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-purple-500 mx-auto rounded-full"></div>
            <p className="text-xl text-gray-400 mt-6">
              Ready to build something amazing together? Let's connect!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8">
              <div className="space-y-6">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:border-purple-500 focus:outline-none transition-colors text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:border-purple-500 focus:outline-none transition-colors text-white placeholder-gray-400"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:border-purple-500 focus:outline-none transition-colors text-white placeholder-gray-400 resize-none"
                  ></textarea>
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg font-semibold transition-all duration-300 hover:from-purple-500 hover:to-blue-500 hover:shadow-lg hover:shadow-purple-500/25 hover:scale-[1.02]"
                >
                  Send Message
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-8">
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6 text-center">Connect With Me</h3>
                <div className="grid grid-cols-2 gap-4">
                  <a href="https://www.linkedin.com/in/raj-pal/" className="group flex items-center space-x-3 p-4 bg-gray-800/50 rounded-lg hover:bg-blue-600/20 hover:border-blue-500/50 border border-transparent transition-all">
                    <Linkedin className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-300 group-hover:text-white">LinkedIn</span>
                  </a>
                  <a href="#" className="group flex items-center space-x-3 p-4 bg-gray-800/50 rounded-lg hover:bg-purple-600/20 hover:border-purple-500/50 border border-transparent transition-all">
                    <Github className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-300 group-hover:text-white">GitHub</span>
                  </a>
                  <a href="#" className="group flex items-center space-x-3 p-4 bg-gray-800/50 rounded-lg hover:bg-blue-400/20 hover:border-blue-400/50 border border-transparent transition-all">
                    <Twitter className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-300 group-hover:text-white">Twitter</span>
                  </a>
                  <a href="#" className="group flex items-center space-x-3 p-4 bg-gray-800/50 rounded-lg hover:bg-green-600/20 hover:border-green-500/50 border border-transparent transition-all">
                    <Mail className="w-6 h-6 text-green-400 group-hover:scale-110 transition-transform" />
                    <span className="text-gray-300 group-hover:text-white">Email</span>
                  </a>
                </div>
              </div>

              <div className="text-center">
                <p className="text-gray-400 mb-4">
                  Let's build the future together
                </p>
                <div className="flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-200"></div>
                  <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse delay-400"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
            <Footer/>

    </div>
  );
};

export default Portfolio;