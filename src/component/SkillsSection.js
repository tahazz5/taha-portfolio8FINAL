import React, { useState, useRef, useEffect } from 'react';
import { Cpu, Code, Settings, Database, Wifi, Monitor, TrendingUp, Zap, Activity, Layers, CircuitBoard, Brain } from 'lucide-react';
import SkillBar from './SkillBar';

const SkillsSection = () => {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const sectionRef = useRef(null);

  const skillsStyles = {
    section: { 
      marginTop: '4rem',
      position: 'relative',
      overflow: 'hidden'
    },
    sectionHeader: {
      textAlign: 'center',
      marginBottom: '3rem'
    },
    sectionTitle: { 
      fontSize: '1.5rem', 
      fontWeight: '700',
      marginBottom: '1rem'
    },
    sectionSubtitle: {
      color: '#9ca3af',
      fontSize: '1.1rem',
      maxWidth: '600px',
      margin: '0 auto'
    },
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      marginTop: '2rem'
    },
    skillCard: {
      backgroundColor: '#1f2937',
      padding: '2rem',
      borderRadius: '16px',
      border: '1px solid rgba(59, 130, 246, 0.1)',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      transform: 'translateY(30px)',
      opacity: 0
    },
    skillCardVisible: {
      transform: 'translateY(0)',
      opacity: 1
    },
    skillCardHover: {
      transform: 'translateY(-8px)',
      borderColor: 'rgba(59, 130, 246, 0.3)',
      boxShadow: '0 25px 50px rgba(59, 130, 246, 0.15)'
    },
    cardGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05))',
      opacity: 0,
      transition: 'opacity 0.3s ease'
    },
    cardHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '2rem',
      position: 'relative',
      zIndex: 1
    },
    cardIcon: {
      padding: '1rem',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)',
      transition: 'all 0.3s ease'
    },
    cardIconHover: {
      transform: 'scale(1.1) rotate(5deg)',
      boxShadow: '0 12px 30px rgba(59, 130, 246, 0.4)'
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: '700',
      color: 'white'
    },
    cardSubtitle: {
      fontSize: '0.875rem',
      color: '#9ca3af',
      marginTop: '0.25rem'
    },
    skillsContainer: {
      position: 'relative',
      zIndex: 1
    },
    floatingElements: {
      position: 'absolute',
      top: '20%',
      right: '10%',
      width: '100px',
      height: '100px',
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
      borderRadius: '50%',
      filter: 'blur(40px)',
      animation: 'float 6s ease-in-out infinite',
      pointerEvents: 'none'
    },
    floatingElements2: {
      position: 'absolute',
      bottom: '30%',
      left: '5%',
      width: '80px',
      height: '80px',
      background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(59, 130, 246, 0.1))',
      borderRadius: '50%',
      filter: 'blur(30px)',
      animation: 'float 8s ease-in-out infinite reverse',
      pointerEvents: 'none'
    }
  };

  const skillCategories = [
    {
      title: 'Embedded Systems',
      subtitle: 'Hardware & Firmware',
      icon: CircuitBoard,
      color: '#10b981',
      skills: [
        { name: 'STM32/ARM Cortex', level: 95, icon: Cpu },
        { name: 'C/C++ Embedded', level: 92, icon: Code },
        { name: 'FreeRTOS/RTOS', level: 88, icon: Settings },
        { name: 'Device Drivers', level: 85, icon: Database }
      ]
    },
    {
      title: 'Software Development',
      subtitle: 'Applications & Web',
      icon: Monitor,
      color: '#3b82f6',
      skills: [
        { name: 'Java/Python', level: 90, icon: Code },
        { name: 'Node.js/React', level: 85, icon: Layers },
        { name: 'Network Programming', level: 82, icon: Wifi },
        { name: 'Qt Framework', level: 80, icon: Monitor }
      ]
    },
    {
      title: 'AI & Signal Processing',
      subtitle: 'Machine Learning & DSP',
      icon: Brain,
      color: '#8b5cf6',
      skills: [
        { name: 'TensorFlow Lite', level: 88, icon: TrendingUp },
        { name: 'Edge AI/LSTM', level: 85, icon: Zap },
        { name: 'Signal Processing', level: 82, icon: Activity },
        { name: 'IoT Protocols', level: 87, icon: Wifi }
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleCards(prev => new Set([...prev, entry.target.dataset.index]));
            }, index * 200);
          }
        });
      },
      { threshold: 0.2 }
    );

    const cards = document.querySelectorAll('[data-skill-card]');
    cards.forEach((card, index) => {
      card.dataset.index = index;
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" style={skillsStyles.section} ref={sectionRef}>
      {/* Éléments flottants */}
      <div style={skillsStyles.floatingElements} />
      <div style={skillsStyles.floatingElements2} />
      
      <div style={skillsStyles.sectionHeader}>
        <h2 style={skillsStyles.sectionTitle}>Compétences Techniques</h2>
        <p style={skillsStyles.sectionSubtitle}>
          Expertise approfondie en systèmes embarqués, développement logiciel et intelligence artificielle
        </p>
      </div>
      
      <div style={skillsStyles.skillsGrid}>
        {skillCategories.map((category, categoryIndex) => (
          <div 
            key={categoryIndex}
            data-skill-card
            style={{
              ...skillsStyles.skillCard,
              ...(visibleCards.has(categoryIndex.toString()) ? skillsStyles.skillCardVisible : {}),
              transitionDelay: `${categoryIndex * 100}ms`
            }}
            onMouseEnter={(e) => {
              Object.assign(e.currentTarget.style, skillsStyles.skillCardHover);
              const glow = e.currentTarget.querySelector('[data-glow]');
              if (glow) glow.style.opacity = '1';
              const icon = e.currentTarget.querySelector('[data-icon]');
              if (icon) Object.assign(icon.style, skillsStyles.cardIconHover);
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = visibleCards.has(categoryIndex.toString()) ? 'translateY(0)' : 'translateY(30px)';
              e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.1)';
              e.currentTarget.style.boxShadow = 'none';
              const glow = e.currentTarget.querySelector('[data-glow]');
              if (glow) glow.style.opacity = '0';
              const icon = e.currentTarget.querySelector('[data-icon]');
              if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.3)';
              }
            }}
          >
            <div 
              data-glow
              style={skillsStyles.cardGlow}
            />
            
            <div style={skillsStyles.cardHeader}>
              <div 
                data-icon
                style={{
                  ...skillsStyles.cardIcon,
                  background: `linear-gradient(135deg, ${category.color}, ${category.color}dd)`
                }}
              >
                <category.icon size={24} color="white" />
              </div>
              <div>
                <h3 style={skillsStyles.cardTitle}>{category.title}</h3>
                <p style={skillsStyles.cardSubtitle}>{category.subtitle}</p>
              </div>
            </div>
            
            <div style={skillsStyles.skillsContainer}>
              {category.skills.map((skill, skillIndex) => (
                <SkillBar 
                  key={skillIndex}
                  name={skill.name} 
                  level={skill.level} 
                  Icon={skill.icon}
                  color={category.color}
                  delay={categoryIndex * 200 + skillIndex * 100}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(-20px) rotate(120deg); }
            66% { transform: translateY(-10px) rotate(240deg); }
          }
        `}
      </style>
    </section>
  );
};

export default SkillsSection;
