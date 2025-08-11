import React, { useState, useEffect, useRef } from 'react';

const SkillBar = ({ name, level = 50, Icon, delay = 0, color = '#60a5fa' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedLevel, setAnimatedLevel] = useState(0);
  const barRef = useRef(null);

  const skillStyles = {
    skillBar: {
      marginTop: '1rem',
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
      transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`
    },
    skillBarHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontSize: '0.875rem',
      marginBottom: '0.75rem'
    },
    skillInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    },
    iconContainer: {
      padding: '0.5rem',
      borderRadius: '8px',
      background: `linear-gradient(135deg, ${color}20, ${color}10)`,
      border: `1px solid ${color}30`,
      transition: 'all 0.3s ease'
    },
    skillName: {
      fontWeight: '600',
      color: 'white'
    },
    skillLevel: {
      fontSize: '0.75rem',
      color: color,
      fontWeight: '700',
      minWidth: '40px',
      textAlign: 'right'
    },
    skillBarTrack: {
      width: '100%',
      height: '8px',
      backgroundColor: 'rgba(17, 24, 39, 0.8)',
      borderRadius: '6px',
      overflow: 'hidden',
      position: 'relative',
      border: '1px solid rgba(75, 85, 99, 0.2)'
    },
    skillBarFill: {
      height: '100%',
      background: `linear-gradient(90deg, ${color}, ${color}dd)`,
      borderRadius: '6px',
      width: `${animatedLevel}%`,
      transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden'
    },
    skillBarGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `linear-gradient(90deg, transparent, ${color}40, transparent)`,
      animation: animatedLevel > 0 ? 'shimmer 2s ease-in-out infinite' : 'none'
    },
    skillBarPulse: {
      position: 'absolute',
      top: '50%',
      right: '4px',
      transform: 'translateY(-50%)',
      width: '4px',
      height: '4px',
      borderRadius: '50%',
      backgroundColor: 'white',
      boxShadow: `0 0 8px ${color}`,
      animation: animatedLevel > 0 ? 'pulse 1.5s ease-in-out infinite' : 'none'
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Démarrer l'animation de la barre après un délai
          setTimeout(() => {
            setAnimatedLevel(level);
          }, delay + 200);
        }
      },
      { threshold: 0.3 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => {
      if (barRef.current) {
        observer.unobserve(barRef.current);
      }
    };
  }, [level, delay]);

  return (
    <div ref={barRef} style={skillStyles.skillBar}>
      <div style={skillStyles.skillBarHeader}>
        <div style={skillStyles.skillInfo}>
          <div style={skillStyles.iconContainer}>
            <Icon size={16} color={color} />
          </div>
          <span style={skillStyles.skillName}>{name}</span>
        </div>
        <div style={skillStyles.skillLevel}>{animatedLevel.toFixed(0)}%</div>
      </div>
      <div style={skillStyles.skillBarTrack}>
        <div style={skillStyles.skillBarFill}>
          <div style={skillStyles.skillBarGlow} />
          {animatedLevel > 0 && <div style={skillStyles.skillBarPulse} />}
        </div>
      </div>

      <style>
        {`
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: translateY(-50%) scale(1); }
            50% { opacity: 0.6; transform: translateY(-50%) scale(1.2); }
          }
        `}
      </style>
    </div>
  );
};

export default SkillBar;