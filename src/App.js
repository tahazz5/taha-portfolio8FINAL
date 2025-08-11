import React, { useState, useEffect } from 'react';

// Import all components
import LoadingScreen from './component/LoadingScreen';
import Navigation from './component/Navigation';
import AnimatedBackground from './component/AnimatedBackground';
import AboutSection from './component/AboutSection';
import ProjectsSection from './component/ProjectsSection';
import SkillsSection from './component/SkillsSection';
import ContactSection from './component/ContactSection';
import ProjectModal from './component/ProjectModal';
import Footer from './component/Footer';

export default function App() {
  // Global state management
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [skillFilter, setSkillFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Global app styles
  const appStyles = {
    container: {
      position: 'relative',
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #1f2937, #374151)',
      color: 'white',
      overflowX: 'hidden',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    main: {
      padding: '0 2rem 8rem'
    }
  };

  // Loading animation effect
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Mouse tracking for parallax effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div style={appStyles.container}>
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Loading Screen */}
      <LoadingScreen isLoading={isLoading} />

      {/* Navigation */}
      <Navigation 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />

      {/* Main Content */}
      <main style={appStyles.main}>
      

        {/* About Section */}
        <AboutSection />

        {/* Projects Section */}
        <ProjectsSection 
          skillFilter={skillFilter} 
          setSkillFilter={setSkillFilter} 
          setSelectedProject={setSelectedProject} 
        />

        {/* Skills Section */}
        <SkillsSection />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Modal */}
      <ProjectModal 
        selectedProject={selectedProject} 
        setSelectedProject={setSelectedProject} 
      />
    </div>
  );
}