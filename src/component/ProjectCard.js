import React, { useState, useRef, useEffect } from 'react';
import { Code, ExternalLink, Github, Calendar, Award, Zap, Play, Eye, Star } from 'lucide-react';

const ProjectCard = ({ project, setSelectedProject, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [animationPhase, setAnimationPhase] = useState(0);
  const cardRef = useRef(null);

  const projectStyles = {
    projectCard: {
      backgroundColor: '#1f2937',
      borderRadius: '24px',
      padding: '0',
      border: '1px solid rgba(59, 130, 246, 0.1)',
      transition: 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden',
      transform: isVisible 
        ? `translateY(0) scale(1) rotate(0deg)` 
        : `translateY(60px) scale(0.8) rotate(-2deg)`,
      opacity: isVisible ? 1 : 0,
      transitionDelay: `${delay}ms`,
      boxShadow: isHovered 
        ? '0 30px 80px rgba(59, 130, 246, 0.25), 0 0 0 1px rgba(59, 130, 246, 0.1)' 
        : '0 10px 30px rgba(0, 0, 0, 0.1)'
    },
    projectCardHover: {
      transform: 'translateY(-20px) scale(1.03) rotate(1deg)',
      borderColor: 'rgba(59, 130, 246, 0.5)'
    },
    cardGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `linear-gradient(135deg, ${
        project?.category === 'embedded' ? 'rgba(16, 185, 129, 0.15)' : 
        project?.category === 'ai' ? 'rgba(139, 92, 246, 0.15)' : 
        'rgba(59, 130, 246, 0.15)'
      }, transparent)`,
      opacity: isHovered ? 1 : 0,
      transition: 'all 0.4s ease',
      borderRadius: '24px'
    },
    magicParticles: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: 'none',
      overflow: 'hidden',
      borderRadius: '24px'
    },
    particle: {
      position: 'absolute',
      width: '4px',
      height: '4px',
      borderRadius: '50%',
      background: project?.category === 'embedded' ? '#10b981' : 
                 project?.category === 'ai' ? '#8b5cf6' : '#3b82f6',
      opacity: isHovered ? 1 : 0,
      transition: 'opacity 0.3s ease'
    },
    cardHeader: {
      padding: '2rem 2rem 1rem',
      position: 'relative',
      zIndex: 3
    },
    categoryBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.75rem 1.5rem',
      borderRadius: '25px',
      fontSize: '0.75rem',
      fontWeight: '700',
      marginBottom: '1.5rem',
      background: project?.category === 'embedded' 
        ? 'linear-gradient(135deg, #10b981, #059669, #047857)' :
        project?.category === 'ai' 
        ? 'linear-gradient(135deg, #8b5cf6, #7c3aed, #6d28d9)' :
        'linear-gradient(135deg, #3b82f6, #2563eb, #1d4ed8)',
      color: 'white',
      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)',
      transform: isHovered ? 'scale(1.05) translateY(-2px)' : 'scale(1)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    },
    projectTitle: {
      fontSize: '1.5rem',
      fontWeight: '800',
      color: 'white',
      marginBottom: '0.75rem',
      lineHeight: '1.2',
      transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
      transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    },
    projectMeta: {
      display: 'flex',
      alignItems: 'center',
      gap: '1.5rem',
      color: '#9ca3af',
      fontSize: '0.875rem',
      marginBottom: '1rem'
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
      transition: 'transform 0.3s ease'
    },
    cardContent: {
      padding: '0 2rem 1.5rem',
      position: 'relative',
      zIndex: 3
    },
    projectDescription: {
      color: '#d1d5db',
      lineHeight: '1.7',
      marginBottom: '2rem',
      fontSize: '0.95rem',
      opacity: isHovered ? 1 : 0.9,
      transition: 'opacity 0.3s ease'
    },
    techTags: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.75rem',
      marginBottom: '2rem'
    },
    techTag: {
      padding: '0.5rem 1rem',
      backgroundColor: 'rgba(17, 24, 39, 0.9)',
      borderRadius: '15px',
      fontSize: '0.75rem',
      color: '#9ca3af',
      border: '1px solid rgba(75, 85, 99, 0.4)',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden'
    },
    techTagHover: {
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      borderColor: 'rgba(59, 130, 246, 0.6)',
      color: '#60a5fa',
      transform: 'translateY(-4px) scale(1.05)',
      boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)'
    },
    cardFooter: {
      padding: '0 2rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'relative',
      zIndex: 3
    },
    projectControls: {
      display: 'flex',
      gap: '1rem'
    },
    controlButton: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '50px',
      height: '50px',
      borderRadius: '16px',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      position: 'relative',
      overflow: 'hidden'
    },
    githubButton: {
      backgroundColor: 'rgba(51, 51, 51, 0.9)',
      color: '#f3f4f6',
      border: '2px solid rgba(75, 85, 99, 0.5)'
    },
    githubButtonHover: {
      backgroundColor: '#333333',
      transform: 'scale(1.15) rotate(5deg)',
      boxShadow: '0 15px 35px rgba(51, 51, 51, 0.5)'
    },
    demoButton: {
      backgroundColor: 'rgba(5, 150, 105, 0.9)',
      color: 'white',
      border: '2px solid rgba(5, 150, 105, 0.5)'
    },
    demoButtonHover: {
      backgroundColor: '#059669',
      transform: 'scale(1.15) rotate(-5deg)',
      boxShadow: '0 15px 35px rgba(5, 150, 105, 0.5)'
    },
    detailsButton: {
      backgroundColor: 'rgba(59, 130, 246, 0.9)',
      color: 'white',
      border: '2px solid rgba(59, 130, 246, 0.5)'
    },
    detailsButtonHover: {
      backgroundColor: '#3b82f6',
      transform: 'scale(1.15) rotate(5deg)',
      boxShadow: '0 15px 35px rgba(59, 130, 246, 0.5)'
    },
    statusIndicator: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.75rem 1.25rem',
      borderRadius: '25px',
      backgroundColor: 'rgba(16, 185, 129, 0.15)',
      border: '2px solid rgba(16, 185, 129, 0.4)',
      color: '#10b981',
      fontSize: '0.75rem',
      fontWeight: '700',
      transform: isHovered ? 'scale(1.05)' : 'scale(1)',
      transition: 'transform 0.3s ease'
    },
    floatingIcon: {
      position: 'absolute',
      top: '2rem',
      right: '2rem',
      width: '70px',
      height: '70px',
      borderRadius: '20px',
      background: `linear-gradient(135deg, ${
        project?.category === 'embedded' ? 'rgba(16, 185, 129, 0.3)' : 
        project?.category === 'ai' ? 'rgba(139, 92, 246, 0.3)' : 
        'rgba(59, 130, 246, 0.3)'
      }, transparent)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backdropFilter: 'blur(15px)',
      border: '2px solid rgba(255, 255, 255, 0.1)',
      transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      zIndex: 2,
      transform: isHovered ? 'rotate(15deg) scale(1.1)' : 'rotate(0deg) scale(1)'
    },
    rippleEffect: {
      position: 'absolute',
      borderRadius: '50%',
      transform: 'scale(0)',
      animation: isHovered ? 'ripple 0.6s linear' : 'none',
      backgroundColor: 'rgba(59, 130, 246, 0.3)'
    }
  };

  // Animation phases
  useEffect(() => {
    if (isVisible) {
      const phases = [0, 1, 2, 3];
      phases.forEach((phase, index) => {
        setTimeout(() => {
          setAnimationPhase(phase);
        }, index * 200);
      });
    }
  }, [isVisible]);

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  // Particle animation
  const createParticles = () => {
    const particles = [];
    for (let i = 0; i < 8; i++) {
      particles.push(
        <div
          key={i}
          style={{
            ...projectStyles.particle,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.1}s`,
            animation: isHovered ? 'float 3s ease-in-out infinite' : 'none'
          }}
        />
      );
    }
    return particles;
  };

  const getCategoryIcon = () => {
    switch (project?.category) {
      case 'embedded': return <Zap size={28} color="#10b981" />;
      case 'ai': return <Award size={28} color="#8b5cf6" />;
      default: return <Code size={28} color="#3b82f6" />;
    }
  };

  const getCategoryLabel = () => {
    switch (project?.category) {
      case 'embedded': return 'EMBEDDED SYSTEMS';
      case 'ai': return 'ARTIFICIAL INTELLIGENCE';
      case 'software': return 'SOFTWARE DEVELOPMENT';
      default: return 'PROJECT';
    }
  };

  return (
    <div 
      ref={cardRef}
      style={{
        ...projectStyles.projectCard,
        ...(isHovered ? projectStyles.projectCardHover : {})
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setSelectedProject(project)}
    >
      {/* Magic Particles */}
      <div style={projectStyles.magicParticles}>
        {createParticles()}
      </div>

      {/* Card Glow */}
      <div style={projectStyles.cardGlow} />
      
      {/* Floating Category Icon */}
      <div style={projectStyles.floatingIcon}>
        {getCategoryIcon()}
      </div>

      <div style={projectStyles.cardHeader}>
        <div style={projectStyles.categoryBadge}>
          <Star size={14} />
          {getCategoryLabel()}
        </div>
        
        <h3 style={projectStyles.projectTitle}>
          {project?.title || 'Project'}
        </h3>
        
        <div style={projectStyles.projectMeta}>
          <div style={projectStyles.metaItem}>
            <Calendar size={16} />
            <span>{project?.year}</span>
          </div>
          <div style={projectStyles.metaItem}>
            <Eye size={16} />
            <span>Production Ready</span>
          </div>
        </div>
      </div>

      <div style={projectStyles.cardContent}>
        <p style={projectStyles.projectDescription}>
          {project?.description}
        </p>

        <div style={projectStyles.techTags}>
          {project?.technologies?.map((tech, index) => (
            <span 
              key={index} 
              style={{
                ...projectStyles.techTag,
                transitionDelay: `${index * 50}ms`,
                opacity: animationPhase >= 2 ? 1 : 0,
                transform: animationPhase >= 2 ? 'translateY(0)' : 'translateY(20px)'
              }}
              onMouseEnter={(e) => Object.assign(e.target.style, projectStyles.techTagHover)}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(17, 24, 39, 0.9)';
                e.target.style.borderColor = 'rgba(75, 85, 99, 0.4)';
                e.target.style.color = '#9ca3af';
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = 'none';
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div style={{
        ...projectStyles.cardFooter,
        opacity: animationPhase >= 3 ? 1 : 0,
        transform: animationPhase >= 3 ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.5s ease 0.6s'
      }}>
        <div style={projectStyles.statusIndicator}>
          <div style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            backgroundColor: '#10b981',
            animation: 'pulse 2s infinite'
          }} />
          <span>ACTIVE PROJECT</span>
        </div>

        <div style={projectStyles.projectControls}>
          {project?.githubUrl && (
            <button 
              style={{
                ...projectStyles.controlButton,
                ...projectStyles.githubButton
              }}
              onMouseEnter={(e) => Object.assign(e.target.style, projectStyles.githubButtonHover)}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(51, 51, 51, 0.9)';
                e.target.style.transform = 'scale(1) rotate(0deg)';
                e.target.style.boxShadow = 'none';
              }}
              onClick={(e) => {
                e.stopPropagation();
                window.open(project.githubUrl, '_blank');
              }}
              title="Code Source"
            >
              <Github size={20} />
            </button>
          )}
          
          {project?.demoUrl && (
            <button 
              style={{
                ...projectStyles.controlButton,
                ...projectStyles.demoButton
              }}
              onMouseEnter={(e) => Object.assign(e.target.style, projectStyles.demoButtonHover)}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(5, 150, 105, 0.9)';
                e.target.style.transform = 'scale(1) rotate(0deg)';
                e.target.style.boxShadow = 'none';
              }}
              onClick={(e) => {
                e.stopPropagation();
                window.open(project.demoUrl, '_blank');
              }}
              title="Voir la Démo"
            >
              <Play size={20} />
            </button>
          )}
          
          <button 
            style={{
              ...projectStyles.controlButton,
              ...projectStyles.detailsButton
            }}
            onMouseEnter={(e) => Object.assign(e.target.style, projectStyles.detailsButtonHover)}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'rgba(59, 130, 246, 0.9)';
              e.target.style.transform = 'scale(1) rotate(0deg)';
              e.target.style.boxShadow = 'none';
            }}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProject(project);
            }}
            title="Voir les Détails"
          >
            <Eye size={20} />
          </button>
        </div>
      </div>

      <style>
        {`
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.7; transform: scale(1.1); }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            25% { transform: translateY(-10px) rotate(90deg); }
            50% { transform: translateY(-5px) rotate(180deg); }
            75% { transform: translateY(-15px) rotate(270deg); }
          }
          @keyframes ripple {
            to {
              transform: scale(4);
              opacity: 0;
            }
          }
        `}
      </style>
    </div>
  );
};

export default ProjectCard;