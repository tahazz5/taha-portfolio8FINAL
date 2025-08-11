import React, { useState, useEffect } from 'react';
import { Github, ExternalLink, X, Calendar, Award, Zap, Code, Users, Clock, Star, Target, TrendingUp } from 'lucide-react';

const ProjectModal = ({ selectedProject, setSelectedProject }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const modalStyles = {
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(12px)',
      opacity: isVisible ? 1 : 0,
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
    },
    modalContent: {
      width: '100%',
      maxWidth: '1000px',
      maxHeight: '90vh',
      backgroundColor: '#0f172a',
      borderRadius: '24px',
      margin: '2rem',
      overflow: 'hidden',
      transform: isVisible ? 'scale(1) translateY(0) rotate(0deg)' : 'scale(0.8) translateY(40px) rotate(-3deg)',
      transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      border: '2px solid rgba(59, 130, 246, 0.3)',
      boxShadow: '0 40px 100px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(59, 130, 246, 0.1)'
    },
    modalHeader: {
      position: 'relative',
      padding: '3rem 3rem 2rem',
      background: selectedProject?.category === 'embedded' 
        ? 'linear-gradient(135deg, #065f46, #047857, #059669)' :
        selectedProject?.category === 'ai' 
        ? 'linear-gradient(135deg, #581c87, #7c3aed, #8b5cf6)' :
        'linear-gradient(135deg, #1e40af, #3b82f6, #60a5fa)',
      borderBottom: '2px solid rgba(255, 255, 255, 0.1)',
      overflow: 'hidden'
    },
    headerPattern: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: 0.1,
      backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
      backgroundSize: '20px 20px'
    },
    closeButton: {
      position: 'absolute',
      top: '1.5rem',
      right: '1.5rem',
      width: '50px',
      height: '50px',
      borderRadius: '15px',
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      color: 'white',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      backdropFilter: 'blur(10px)'
    },
    closeButtonHover: {
      backgroundColor: 'rgba(255, 255, 255, 0.25)',
      transform: 'scale(1.1) rotate(90deg)',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
    },
    modalTitle: {
      fontSize: '2rem',
      fontWeight: '800',
      color: 'white',
      marginBottom: '1rem',
      position: 'relative',
      zIndex: 2
    },
    modalMeta: {
      display: 'flex',
      alignItems: 'center',
      gap: '2rem',
      color: 'rgba(255, 255, 255, 0.9)',
      fontSize: '1rem',
      position: 'relative',
      zIndex: 2
    },
    metaItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.75rem 1.25rem',
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      borderRadius: '15px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    },
    tabContainer: {
      display: 'flex',
      backgroundColor: '#1e293b',
      borderBottom: '1px solid rgba(75, 85, 99, 0.3)'
    },
    tab: {
      flex: 1,
      padding: '1.5rem 2rem',
      backgroundColor: 'transparent',
      border: 'none',
      color: '#9ca3af',
      cursor: 'pointer',
      fontSize: '0.875rem',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      position: 'relative'
    },
    activeTab: {
      color: '#60a5fa',
      backgroundColor: 'rgba(59, 130, 246, 0.1)'
    },
    tabIndicator: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '3px',
      background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
      borderRadius: '2px'
    },
    modalBody: {
      padding: '3rem',
      overflowY: 'auto',
      maxHeight: '50vh',
      backgroundColor: '#0f172a'
    },
    description: {
      color: '#d1d5db',
      lineHeight: '1.8',
      fontSize: '1.1rem',
      marginBottom: '3rem'
    },
    sectionTitle: {
      fontSize: '1.5rem',
      fontWeight: '700',
      color: 'white',
      marginBottom: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    },
    techGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
      gap: '1.5rem',
      marginBottom: '3rem'
    },
    techTag: {
      padding: '1.5rem',
      backgroundColor: '#1e293b',
      borderRadius: '16px',
      textAlign: 'center',
      border: '2px solid rgba(59, 130, 246, 0.2)',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden'
    },
    techTagHover: {
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      borderColor: 'rgba(59, 130, 246, 0.5)',
      transform: 'translateY(-8px) scale(1.05)',
      boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)'
    },
    techName: {
      fontSize: '1rem',
      fontWeight: '700',
      color: 'white',
      position: 'relative',
      zIndex: 2
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '1.5rem',
      marginBottom: '3rem'
    },
    statCard: {
      padding: '2rem',
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
      borderRadius: '16px',
      border: '2px solid rgba(59, 130, 246, 0.3)',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      transition: 'transform 0.3s ease'
    },
    statCardHover: {
      transform: 'scale(1.05)'
    },
    statValue: {
      fontSize: '2rem',
      fontWeight: '800',
      color: '#60a5fa',
      marginBottom: '0.5rem'
    },
    statLabel: {
      fontSize: '0.875rem',
      color: '#9ca3af',
      textTransform: 'uppercase',
      fontWeight: '600',
      letterSpacing: '0.5px'
    },
    modalFooter: {
      padding: '2rem 3rem',
      borderTop: '2px solid rgba(75, 85, 99, 0.3)',
      backgroundColor: '#1e293b',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    projectInfo: {
      color: '#9ca3af',
      fontSize: '0.875rem'
    },
    linksContainer: {
      display: 'flex',
      gap: '1.5rem'
    },
    linkButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '1rem 2rem',
      borderRadius: '15px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '0.875rem',
      fontWeight: '700',
      textDecoration: 'none',
      transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      position: 'relative',
      overflow: 'hidden'
    },
    githubButton: {
      backgroundColor: '#1f2937',
      color: 'white',
      border: '2px solid #4b5563'
    },
    githubButtonHover: {
      backgroundColor: '#374151',
      transform: 'translateY(-4px) scale(1.05)',
      boxShadow: '0 15px 35px rgba(31, 41, 55, 0.4)',
      borderColor: '#6b7280'
    },
    demoButton: {
      background: 'linear-gradient(135deg, #059669, #10b981)',
      color: 'white',
      border: '2px solid #059669'
    },
    demoButtonHover: {
      background: 'linear-gradient(135deg, #047857, #059669)',
      transform: 'translateY(-4px) scale(1.05)',
      boxShadow: '0 15px 35px rgba(5, 150, 105, 0.4)',
      borderColor: '#10b981'
    },
    shimmerEffect: {
      position: 'absolute',
      top: 0,
      left: '-100%',
      width: '100%',
      height: '100%',
      background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
      transition: 'left 0.5s ease'
    }
  };

  useEffect(() => {
    if (selectedProject) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden';
    } else {
      setIsVisible(false);
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => setSelectedProject(null), 500);
  };

  const getProjectStats = () => {
    const stats = {
      embedded: [
        { value: '25%', label: 'Performance Boost', icon: TrendingUp },
        { value: '99.9%', label: 'System Uptime', icon: Target },
        { value: '<1ms', label: 'Response Time', icon: Zap }
      ],
      ai: [
        { value: '40%', label: 'Latency Reduction', icon: TrendingUp },
        { value: '94.5%', label: 'Model Accuracy', icon: Target },
        { value: 'Edge', label: 'AI Deployment', icon: Zap }
      ],
      software: [
        { value: '30%', label: 'Code Optimization', icon: TrendingUp },
        { value: '100K+', label: 'Requests/Second', icon: Target },
        { value: 'Multi', label: 'Platform Support', icon: Zap }
      ]
    };
    return stats[selectedProject?.category] || stats.software;
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <>
            <p style={modalStyles.description}>
              {selectedProject?.description}
            </p>

            <h4 style={modalStyles.sectionTitle}>
              <TrendingUp size={24} color="#60a5fa" />
              Performances & Métriques
            </h4>
            
            <div style={modalStyles.statsGrid}>
              {getProjectStats().map((stat, index) => (
                <div 
                  key={index} 
                  style={modalStyles.statCard}
                  onMouseEnter={(e) => Object.assign(e.target.style, modalStyles.statCardHover)}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                  <stat.icon size={32} color="#60a5fa" style={{ marginBottom: '1rem' }} />
                  <div style={modalStyles.statValue}>{stat.value}</div>
                  <div style={modalStyles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
          </>
        );
      
      case 'tech':
        return (
          <>
            <h4 style={modalStyles.sectionTitle}>
              <Code size={24} color="#60a5fa" />
              Technologies & Frameworks
            </h4>
            
            <div style={modalStyles.techGrid}>
              {selectedProject?.technologies?.map((tech, index) => (
                <div 
                  key={index} 
                  style={modalStyles.techTag}
                  onMouseEnter={(e) => {
                    Object.assign(e.target.style, modalStyles.techTagHover);
                    const shimmer = e.target.querySelector('[data-shimmer]');
                    if (shimmer) shimmer.style.left = '100%';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#1e293b';
                    e.target.style.borderColor = 'rgba(59, 130, 246, 0.2)';
                    e.target.style.transform = 'translateY(0) scale(1)';
                    e.target.style.boxShadow = 'none';
                    const shimmer = e.target.querySelector('[data-shimmer]');
                    if (shimmer) shimmer.style.left = '-100%';
                  }}
                >
                  <div data-shimmer style={modalStyles.shimmerEffect} />
                  <div style={modalStyles.techName}>{tech}</div>
                </div>
              ))}
            </div>

            <h4 style={modalStyles.sectionTitle}>
              <Star size={24} color="#60a5fa" />
              Caractéristiques Clés
            </h4>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
              gap: '1.5rem' 
            }}>
              <div style={{
                padding: '2rem',
                backgroundColor: '#1e293b',
                borderRadius: '16px',
                border: '2px solid rgba(16, 185, 129, 0.3)'
              }}>
                <h5 style={{ color: '#10b981', marginBottom: '1rem', fontWeight: '700' }}>
                  Architecture
                </h5>
                <p style={{ color: '#d1d5db', lineHeight: '1.6' }}>
                  Architecture modulaire optimisée pour la performance et la maintenabilité
                </p>
              </div>
              
              <div style={{
                padding: '2rem',
                backgroundColor: '#1e293b',
                borderRadius: '16px',
                border: '2px solid rgba(139, 92, 246, 0.3)'
              }}>
                <h5 style={{ color: '#8b5cf6', marginBottom: '1rem', fontWeight: '700' }}>
                  Innovation
                </h5>
                <p style={{ color: '#d1d5db', lineHeight: '1.6' }}>
                  Utilisation de technologies de pointe et méthodes innovantes
                </p>
              </div>
            </div>
          </>
        );
      
      case 'details':
        return (
          <>
            <h4 style={modalStyles.sectionTitle}>
              <Users size={24} color="#60a5fa" />
              Détails du Projet
            </h4>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
              gap: '2rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                padding: '1.5rem',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderRadius: '12px',
                border: '1px solid rgba(59, 130, 246, 0.3)'
              }}>
                <Clock size={24} color="#60a5fa" style={{ marginBottom: '0.5rem' }} />
                <h5 style={{ color: 'white', marginBottom: '0.5rem' }}>Durée</h5>
                <p style={{ color: '#d1d5db' }}>6 mois de développement</p>
              </div>
              
              <div style={{
                padding: '1.5rem',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderRadius: '12px',
                border: '1px solid rgba(16, 185, 129, 0.3)'
              }}>
                <Target size={24} color="#10b981" style={{ marginBottom: '0.5rem' }} />
                <h5 style={{ color: 'white', marginBottom: '0.5rem' }}>Statut</h5>
                <p style={{ color: '#d1d5db' }}>Production Ready</p>
              </div>
              
              <div style={{
                padding: '1.5rem',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                borderRadius: '12px',
                border: '1px solid rgba(139, 92, 246, 0.3)'
              }}>
                <Award size={24} color="#8b5cf6" style={{ marginBottom: '0.5rem' }} />
                <h5 style={{ color: 'white', marginBottom: '0.5rem' }}>Complexité</h5>
                <p style={{ color: '#d1d5db' }}>Niveau Avancé</p>
              </div>
            </div>

            <div style={{
              padding: '2rem',
              backgroundColor: '#1e293b',
              borderRadius: '16px',
              border: '2px solid rgba(59, 130, 246, 0.2)'
            }}>
              <h5 style={{ color: '#60a5fa', marginBottom: '1rem', fontWeight: '700' }}>
                Défis Techniques Relevés
              </h5>
              <ul style={{ 
                color: '#d1d5db', 
                lineHeight: '1.8',
                listStyle: 'none',
                padding: 0
              }}>
                <li style={{ marginBottom: '0.5rem', paddingLeft: '1.5rem', position: 'relative' }}>
                  <span style={{ 
                    position: 'absolute', 
                    left: 0, 
                    color: '#10b981' 
                  }}>✓</span>
                  Optimisation des performances temps réel
                </li>
                <li style={{ marginBottom: '0.5rem', paddingLeft: '1.5rem', position: 'relative' }}>
                  <span style={{ 
                    position: 'absolute', 
                    left: 0, 
                    color: '#10b981' 
                  }}>✓</span>
                  Gestion efficace de la mémoire
                </li>
                <li style={{ marginBottom: '0.5rem', paddingLeft: '1.5rem', position: 'relative' }}>
                  <span style={{ 
                    position: 'absolute', 
                    left: 0, 
                    color: '#10b981' 
                  }}>✓</span>
                  Intégration de protocoles complexes
                </li>
              </ul>
            </div>
          </>
        );
      
      default:
        return null;
    }
  };

  if (!selectedProject) return null;

  return (
    <div style={modalStyles.modal} onClick={handleClose}>
      <div 
        style={modalStyles.modalContent} 
        onClick={(e) => e.stopPropagation()}
      >
        <div style={modalStyles.modalHeader}>
          <div style={modalStyles.headerPattern} />
          
          <button 
            onClick={handleClose}
            style={modalStyles.closeButton}
            onMouseEnter={(e) => Object.assign(e.target.style, modalStyles.closeButtonHover)}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
              e.target.style.transform = 'scale(1) rotate(0deg)';
              e.target.style.boxShadow = 'none';
            }}
          >
            <X size={24} />
          </button>
          
          <h3 style={modalStyles.modalTitle}>
            {selectedProject.title}
          </h3>
          
          <div style={modalStyles.modalMeta}>
            <div style={modalStyles.metaItem}>
              <Calendar size={18} />
              <span>{selectedProject.year}</span>
            </div>
            <div style={modalStyles.metaItem}>
              <Award size={18} />
              <span>{selectedProject.category?.toUpperCase()}</span>
            </div>
            <div style={modalStyles.metaItem}>
              <Star size={18} />
              <span>FEATURED PROJECT</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={modalStyles.tabContainer}>
          {[
            { id: 'overview', label: 'Vue d\'ensemble' },
            { id: 'tech', label: 'Technologies' },
            { id: 'details', label: 'Détails' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                ...modalStyles.tab,
                ...(activeTab === tab.id ? modalStyles.activeTab : {})
              }}
              onMouseEnter={(e) => {
                if (activeTab !== tab.id) {
                  e.target.style.color = '#d1d5db';
                  e.target.style.backgroundColor = 'rgba(75, 85, 99, 0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab.id) {
                  e.target.style.color = '#9ca3af';
                  e.target.style.backgroundColor = 'transparent';
                }
              }}
            >
              {tab.label}
              {activeTab === tab.id && <div style={modalStyles.tabIndicator} />}
            </button>
          ))}
        </div>

        <div style={modalStyles.modalBody}>
          {renderTabContent()}
        </div>

        <div style={modalStyles.modalFooter}>
          <div style={modalStyles.projectInfo}>
            <div><strong>Version:</strong> 2.0.0</div>
            <div><strong>Dernière mise à jour:</strong> {selectedProject.year}</div>
          </div>

          <div style={modalStyles.linksContainer}>
            {selectedProject.githubUrl && (
              <a 
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{...modalStyles.linkButton, ...modalStyles.githubButton}}
                onMouseEnter={(e) => Object.assign(e.target.style, modalStyles.githubButtonHover)}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#1f2937';
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = 'none';
                  e.target.style.borderColor = '#4b5563';
                }}
              >
                <Github size={18} />
                <span>Code Source</span>
              </a>
            )}
            
            {selectedProject.demoUrl && (
              <a 
                href={selectedProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{...modalStyles.linkButton, ...modalStyles.demoButton}}
                onMouseEnter={(e) => Object.assign(e.target.style, modalStyles.demoButtonHover)}
                onMouseLeave={(e) => {
                  e.target.style.background = 'linear-gradient(135deg, #059669, #10b981)';
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = 'none';
                  e.target.style.borderColor = '#059669';
                }}
              >
                <ExternalLink size={18} />
                <span>Voir la Démo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;