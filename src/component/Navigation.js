import React, { useState, useEffect } from 'react';
import { Download, Sparkles, Code, Zap, Star, Rocket, Eye } from 'lucide-react';

const Navigation = ({ activeSection, setActiveSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 });
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
    };

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      // Update global glow position based on mouse
      setGlowPosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Download the actual CV file
  const handleDownloadCV = async () => {
    setIsDownloading(true);
    setDownloadProgress(0);
    
    // Simulate download progress
    for (let i = 0; i <= 100; i += 20) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setDownloadProgress(i);
    }
    
    try {
      // Create download link for the CV file
      const cvPath = '/cv/Taha_Aubouhan_CV.pdf'; // Chemin vers votre CV dans public/cv/
      
      const a = document.createElement('a');
      a.href = cvPath;
      a.download = 'Taha_Aubouhan_CV.pdf';
      a.target = '_blank'; // Ouvre dans un nouvel onglet si le téléchargement échoue
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      
    } catch (error) {
      // Fallback: create a link to indicate CV availability
      alert('CV disponible sur demande - Contactez-moi à tahaaubouhan@gmail.com');
    }
    
    setTimeout(() => {
      setIsDownloading(false);
      setDownloadProgress(0);
    }, 500);
  };

  const navStyles = {
    header: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      padding: isScrolled ? '0.5rem 1.5rem' : '0.75rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: isScrolled 
        ? 'rgba(6, 13, 25, 0.96)' 
        : 'rgba(6, 13, 25, 0.90)',
      backdropFilter: 'blur(20px) saturate(150%)',
      borderBottom: isScrolled 
        ? `1px solid rgba(59, 130, 246, 0.3)` 
        : '1px solid rgba(255, 255, 255, 0.05)',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      zIndex: 1000,
      boxShadow: isScrolled 
        ? '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(59, 130, 246, 0.1)' 
        : '0 4px 20px rgba(0, 0, 0, 0.3)',
      overflow: 'hidden'
    },
    headerGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `radial-gradient(circle at ${glowPosition.x}% ${glowPosition.y}%, rgba(59, 130, 246, 0.15) 0%, rgba(139, 92, 246, 0.08) 35%, transparent 70%)`,
      pointerEvents: 'none',
      transition: 'all 0.3s ease',
      opacity: 0.8
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      position: 'relative',
      zIndex: 2
    },
    logoContainer: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '16px'
    },
    logoText: {
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #10b981 100%)',
      backgroundSize: '200% 200%',
      padding: '0.7rem 1.2rem',
      fontWeight: '800',
      fontSize: '1rem',
      color: 'white',
      boxShadow: '0 6px 20px rgba(59, 130, 246, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      position: 'relative',
      overflow: 'hidden',
      letterSpacing: '0.02em',
      textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
      border: '1px solid rgba(255, 255, 255, 0.15)'
    },
    logoShine: {
      position: 'absolute',
      top: 0,
      left: '-100%',
      width: '100%',
      height: '100%',
      background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.6), transparent)',
      transition: 'left 0.8s ease'
    },
    logoStars: {
      position: 'absolute',
      top: '10%',
      right: '10%',
      fontSize: '0.6rem',
      color: '#fbbf24',
      opacity: 0,
      transition: 'all 0.3s ease'
    },
    tagline: {
      fontSize: '0.85rem', 
      color: '#94a3b8',
      fontWeight: '600',
      position: 'relative',
      background: 'linear-gradient(135deg, #94a3b8, #e2e8f0)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      letterSpacing: '0.02em'
    },
    taglineAccents: {
      background: 'linear-gradient(135deg, #60a5fa, #8b5cf6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      fontWeight: '800'
    },
    nav: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      background: 'rgba(6, 13, 25, 0.9)',
      padding: '0.6rem',
      borderRadius: '14px',
      border: '1px solid rgba(59, 130, 246, 0.2)',
      backdropFilter: 'blur(15px)',
      boxShadow: '0 6px 24px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      position: 'relative',
      overflow: 'hidden'
    },
    navGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(139, 92, 246, 0.1), rgba(16, 185, 129, 0.1))',
      borderRadius: '20px',
      opacity: 0,
      transition: 'opacity 0.4s ease'
    },
    navButton: {
      position: 'relative',
      padding: '0.7rem 1rem',
      borderRadius: '10px',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      border: 'none',
      cursor: 'pointer',
      fontSize: '0.85rem',
      fontWeight: '600',
      backgroundColor: 'transparent',
      color: 'rgba(255, 255, 255, 0.75)',
      overflow: 'hidden',
      zIndex: 1,
      letterSpacing: '0.02em'
    },
    navButtonActive: {
      backgroundColor: 'rgba(59, 130, 246, 0.3)',
      color: '#60a5fa',
      boxShadow: '0 0 40px rgba(59, 130, 246, 0.6), inset 0 2px 0 rgba(255, 255, 255, 0.25)',
      transform: 'translateY(-3px) scale(1.08)',
      textShadow: '0 0 15px rgba(96, 165, 250, 0.7)',
      border: '1px solid rgba(59, 130, 246, 0.5)'
    },
    navButtonHover: {
      backgroundColor: 'rgba(255, 255, 255, 0.18)',
      color: 'white',
      transform: 'translateY(-3px) scale(1.05)',
      boxShadow: '0 12px 35px rgba(255, 255, 255, 0.15)',
      textShadow: '0 2px 12px rgba(255, 255, 255, 0.4)'
    },
    buttonGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.4), rgba(139, 92, 246, 0.3))',
      borderRadius: '14px',
      opacity: 0,
      transition: 'opacity 0.4s ease',
      zIndex: -1
    },
    activeIndicator: {
      position: 'absolute',
      bottom: '0',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '70%',
      height: '4px',
      background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #10b981, #f59e0b)',
      borderRadius: '2px',
      boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)',
      animation: 'indicatorPulse 2s ease-in-out infinite'
    },
    floatingOrb: {
      position: 'absolute',
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #60a5fa, #8b5cf6)',
      opacity: 0,
      transition: 'all 0.4s ease',
      boxShadow: '0 0 15px rgba(96, 165, 250, 0.8)',
      zIndex: -1
    },
    downloadButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.6rem',
      padding: '0.7rem 1.2rem',
      borderRadius: '12px',
      background: isDownloading 
        ? 'linear-gradient(135deg, #059669 0%, #10b981 100%)'
        : 'linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%)',
      backgroundSize: '200% 200%',
      color: 'white',
      border: 'none',
      cursor: isDownloading ? 'not-allowed' : 'pointer',
      fontSize: '0.85rem',
      fontWeight: '700',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      boxShadow: '0 6px 20px rgba(5, 150, 105, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
      marginLeft: '1rem',
      position: 'relative',
      overflow: 'hidden',
      letterSpacing: '0.02em',
      textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
      border: '1px solid rgba(255, 255, 255, 0.15)'
    },
    downloadButtonHover: {
      transform: 'translateY(-2px) scale(1.05)',
      boxShadow: '0 10px 30px rgba(5, 150, 105, 0.6), inset 0 2px 0 rgba(255, 255, 255, 0.3)',
      backgroundPosition: '100% 0'
    },
    downloadProgress: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      height: '4px',
      background: 'linear-gradient(90deg, #fbbf24, #f59e0b)',
      borderRadius: '0 0 16px 16px',
      transition: 'width 0.3s ease',
      boxShadow: '0 0 10px rgba(251, 191, 36, 0.6)'
    },
    sparkleContainer: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: 'none',
      overflow: 'hidden'
    },
    sparkle: {
      position: 'absolute',
      fontSize: '0.8rem',
      color: '#fbbf24',
      opacity: 0,
      transition: 'all 0.8s ease'
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Rocket },
    { id: 'about', label: 'À Propos', icon: Eye },
    { id: 'projects', label: 'Projets', icon: Code },
    { id: 'skills', label: 'Compétences', icon: Zap },
    { id: 'contact', label: 'Contact', icon: Star }
  ];

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 120;
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const NavButton = ({ item, index }) => {
    const isActive = activeSection === item.id;
    const isHovered = hoveredItem === item.id;

    return (
      <button
        onClick={() => handleNavClick(item.id)}
        onMouseEnter={(e) => {
          setHoveredItem(item.id);
          const rect = e.target.getBoundingClientRect();
          setGlowPosition({
            x: ((rect.left + rect.width / 2) / window.innerWidth) * 100,
            y: 50
          });
        }}
        onMouseLeave={() => setHoveredItem(null)}
        style={{
          ...navStyles.navButton,
          ...(isActive ? navStyles.navButtonActive : {}),
          ...(isHovered && !isActive ? navStyles.navButtonHover : {}),
          transitionDelay: `${index * 80}ms`
        }}
      >
        <div 
          style={{
            ...navStyles.buttonGlow,
            opacity: isHovered ? 1 : 0
          }}
        />
        
        {/* Enhanced floating orbs */}
        {isHovered && (
          <>
            <div style={{
              ...navStyles.floatingOrb,
              top: '15%',
              left: '15%',
              opacity: 1,
              animationDelay: '0s'
            }} />
            <div style={{
              ...navStyles.floatingOrb,
              top: '75%',
              right: '15%',
              opacity: 1,
              animationDelay: '0.3s'
            }} />
            <div style={{
              ...navStyles.floatingOrb,
              top: '45%',
              left: '85%',
              opacity: 1,
              animationDelay: '0.6s'
            }} />
          </>
        )}
        
        <item.icon size={16} style={{ marginRight: '0.5rem' }} />
        {item.label}
        
        {isActive && (
          <div style={navStyles.activeIndicator} />
        )}
      </button>
    );
  };

  return (
    <header style={navStyles.header}>
      {/* Dynamic glow effect */}
      <div style={navStyles.headerGlow} />
      
      <div style={navStyles.logo}>
        <div 
          style={navStyles.logoContainer}
          onMouseEnter={(e) => {
            const logoText = e.currentTarget.querySelector('[data-logo-text]');
            const shine = e.currentTarget.querySelector('[data-logo-shine]');
            const stars = e.currentTarget.querySelector('[data-logo-stars]');
            if (logoText && shine && stars) {
              logoText.style.transform = 'scale(1.12) rotateY(8deg)';
              logoText.style.backgroundPosition = '100% 0';
              logoText.style.boxShadow = '0 18px 50px rgba(59, 130, 246, 0.8), inset 0 3px 0 rgba(255, 255, 255, 0.4)';
              shine.style.left = '100%';
              stars.style.opacity = '1';
              stars.style.transform = 'scale(1.2) rotate(15deg)';
            }
          }}
          onMouseLeave={(e) => {
            const logoText = e.currentTarget.querySelector('[data-logo-text]');
            const shine = e.currentTarget.querySelector('[data-logo-shine]');
            const stars = e.currentTarget.querySelector('[data-logo-stars]');
            if (logoText && shine && stars) {
              logoText.style.transform = 'scale(1) rotateY(0deg)';
              logoText.style.backgroundPosition = '0% 0';
              logoText.style.boxShadow = '0 12px 35px rgba(59, 130, 246, 0.5), inset 0 2px 0 rgba(255, 255, 255, 0.25)';
              shine.style.left = '-100%';
              stars.style.opacity = '0';
              stars.style.transform = 'scale(1) rotate(0deg)';
            }
          }}
        >
          <div data-logo-text style={navStyles.logoText}>
            <div data-logo-shine style={navStyles.logoShine} />
            <div data-logo-stars style={navStyles.logoStars}>
              <Star size={12} />
            </div>
            Taha Aubouhan
          </div>
        </div>
        <div style={navStyles.tagline}>
          <span style={navStyles.taglineAccents}>Embedded Systems</span> Engineer • 
          <span style={navStyles.taglineAccents}> Software</span> Development • 
          <span style={navStyles.taglineAccents}> AI</span> Enthusiast
        </div>
      </div>

      <nav style={navStyles.nav}>
        <div 
          style={{
            ...navStyles.navGlow,
            opacity: hoveredItem ? 1 : 0
          }}
        />
        
        {navItems.map((item, index) => (
          <NavButton key={item.id} item={item} index={index} />
        ))}
        
        <button 
          style={navStyles.downloadButton}
          disabled={isDownloading}
          onMouseEnter={(e) => {
            if (!isDownloading) {
              Object.assign(e.target.style, navStyles.downloadButtonHover);
              // Enhanced sparkle effect
              const sparkles = e.target.querySelectorAll('[data-sparkle]');
              sparkles.forEach((sparkle, i) => {
                setTimeout(() => {
                  sparkle.style.opacity = '1';
                  sparkle.style.transform = 'translateY(-15px) scale(1.4) rotate(180deg)';
                }, i * 150);
              });
            }
          }}
          onMouseLeave={(e) => {
            if (!isDownloading) {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 12px 35px rgba(5, 150, 105, 0.5), inset 0 2px 0 rgba(255, 255, 255, 0.25)';
              e.target.style.backgroundPosition = '0% 0';
              
              // Hide sparkles
              const sparkles = e.target.querySelectorAll('[data-sparkle]');
              sparkles.forEach(sparkle => {
                sparkle.style.opacity = '0';
                sparkle.style.transform = 'translateY(0) scale(1) rotate(0deg)';
              });
            }
          }}
          onClick={handleDownloadCV}
        >
          <div style={navStyles.sparkleContainer}>
            <Sparkles 
              data-sparkle
              size={14} 
              style={{
                ...navStyles.sparkle,
                top: '15%',
                left: '15%'
              }}
            />
            <Sparkles 
              data-sparkle
              size={12} 
              style={{
                ...navStyles.sparkle,
                top: '65%',
                right: '10%'
              }}
            />
            <Sparkles 
              data-sparkle
              size={10} 
              style={{
                ...navStyles.sparkle,
                bottom: '15%',
                left: '75%'
              }}
            />
            <Star 
              data-sparkle
              size={8} 
              style={{
                ...navStyles.sparkle,
                top: '40%',
                right: '80%'
              }}
            />
          </div>
          
          {/* Progress bar */}
          {isDownloading && (
            <div 
              style={{
                ...navStyles.downloadProgress,
                width: `${downloadProgress}%`
              }}
            />
          )}
          
          <Download size={16} />
          <span>{isDownloading ? `${downloadProgress}%` : 'CV'}</span>
        </button>
      </nav>

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) scale(1); opacity: 1; }
            50% { transform: translateY(-15px) scale(1.15); opacity: 0.9; }
          }
          @keyframes sparkleFloat {
            0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); opacity: 0; }
            25% { transform: translateY(-8px) rotate(90deg) scale(1.2); opacity: 0.6; }
            50% { transform: translateY(-20px) rotate(180deg) scale(1.5); opacity: 1; }
            75% { transform: translateY(-12px) rotate(270deg) scale(1.1); opacity: 0.8; }
          }
          @keyframes glow {
            0%, 100% { box-shadow: 0 0 25px rgba(59, 130, 246, 0.5); }
            50% { box-shadow: 0 0 50px rgba(59, 130, 246, 0.8); }
          }
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            25% { background-position: 100% 25%; }
            50% { background-position: 100% 100%; }
            75% { background-position: 0% 75%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes indicatorPulse {
            0%, 100% { 
              opacity: 1; 
              transform: translateX(-50%) scale(1);
              box-shadow: 0 0 20px rgba(59, 130, 246, 0.8);
            }
            50% { 
              opacity: 0.7; 
              transform: translateX(-50%) scale(1.1);
              box-shadow: 0 0 35px rgba(59, 130, 246, 1);
            }
          }
          @keyframes orbFloat {
            0%, 100% { transform: translateY(0px) scale(1); opacity: 0.8; }
            50% { transform: translateY(-8px) scale(1.2); opacity: 1; }
          }
          
          [data-sparkle] {
            animation: sparkleFloat 3s ease-in-out infinite;
          }
          
          [data-logo-text] {
            animation: gradientShift 4s ease infinite;
          }
          
          .floating-orb {
            animation: orbFloat 2s ease-in-out infinite;
          }
          
          ${navStyles.floatingOrb} {
            animation: orbFloat 2s ease-in-out infinite;
          }
        `}
      </style>
    </header>
  );
};

export default Navigation;