import React, { useState, useRef, useEffect } from 'react';
import { Filter, Grid, Search, Layers } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const ProjectsSection = ({ skillFilter, setSkillFilter, setSelectedProject }) => {
  const [visibleProjects, setVisibleProjects] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);
  const sectionRef = useRef(null);

  const projectsStyles = {
    section: { 
      marginTop: '4rem',
      position: 'relative',
      overflow: 'hidden'
    },
    sectionHeader: {
      textAlign: 'center',
      marginBottom: '4rem',
      position: 'relative'
    },
    sectionTitle: { 
      fontSize: '2.5rem', 
      fontWeight: '800',
      marginBottom: '1rem',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    sectionSubtitle: {
      color: '#9ca3af',
      fontSize: '1.2rem',
      maxWidth: '700px',
      margin: '0 auto 3rem',
      lineHeight: '1.6'
    },
    controlsContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '2rem',
      marginBottom: '4rem',
      flexWrap: 'wrap'
    },
    searchContainer: {
      position: 'relative',
      minWidth: '320px'
    },
    searchInput: {
      width: '100%',
      padding: '1rem 1rem 1rem 3.5rem',
      borderRadius: '16px',
      backgroundColor: 'rgba(17, 24, 39, 0.9)',
      border: '2px solid rgba(75, 85, 99, 0.4)',
      color: 'white',
      fontSize: '0.875rem',
      transition: 'all 0.3s ease',
      outline: 'none',
      backdropFilter: 'blur(10px)'
    },
    searchIcon: {
      position: 'absolute',
      left: '1.25rem',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#9ca3af'
    },
    filterContainer: {
      display: 'flex',
      gap: '0.75rem',
      background: 'rgba(17, 24, 39, 0.9)',
      padding: '0.75rem',
      borderRadius: '16px',
      border: '2px solid rgba(75, 85, 99, 0.4)',
      backdropFilter: 'blur(10px)'
    },
    filterButton: {
      padding: '1rem 1.5rem',
      borderRadius: '12px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '0.875rem',
      fontWeight: '600',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden'
    },
    filterButtonActive: {
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      color: 'white',
      transform: 'scale(1.05)',
      boxShadow: '0 10px 25px rgba(59, 130, 246, 0.4)'
    },
    filterButtonInactive: {
      backgroundColor: 'transparent',
      color: '#9ca3af'
    },
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
      gap: '2.5rem',
      marginTop: '3rem'
    },
    projectsCount: {
      textAlign: 'center',
      color: '#9ca3af',
      fontSize: '0.875rem',
      marginTop: '3rem',
      padding: '1rem',
      backgroundColor: 'rgba(17, 24, 39, 0.6)',
      borderRadius: '12px',
      backdropFilter: 'blur(10px)'
    },
    floatingElements: {
      position: 'absolute',
      top: '15%',
      left: '8%',
      width: '150px',
      height: '150px',
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(139, 92, 246, 0.15))',
      borderRadius: '50%',
      filter: 'blur(80px)',
      animation: 'float 10s ease-in-out infinite',
      pointerEvents: 'none'
    },
    floatingElements2: {
      position: 'absolute',
      bottom: '25%',
      right: '10%',
      width: '120px',
      height: '120px',
      background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(16, 185, 129, 0.15))',
      borderRadius: '50%',
      filter: 'blur(60px)',
      animation: 'float 12s ease-in-out infinite reverse',
      pointerEvents: 'none'
    }
  };

  // Données des projets du portfolio
  const projects = [
    { 
      id: 1,
      title: "Système d'Exploitation Temps Réel", 
      description: "Développement d'un kernel préemptif complet avec scheduler round-robin, gestion des interruptions hardware, memory management dynamique et synchronisation inter-processus. Implémentation de device drivers et system calls en C/Assembly.", 
      year: 2024, 
      category: 'embedded',
      technologies: ['C/Assembly', 'RTOS', 'Memory Management', 'Device Drivers', 'Kernel Development', 'Hardware Abstraction'],
      githubUrl: 'https://github.com/tahaaubouhan/rtos-kernel',
      demoUrl: null,
      status: 'Production Ready',
      complexity: 'Advanced',
      performance: {
        improvement: '25%',
        uptime: '99.9%',
        latency: '<1ms'
      }
    },
    { 
      id: 2,
      title: "Générateur de Signaux STM32H7", 
      description: "Générateur de signaux haute précision sur STM32H7 avec interfaces Qt et React.js/Node.js. Protocoles UART/SPI/I2C, MQTT/WebSockets, optimisation 25% via DMA et interrupt handling avancé.", 
      year: 2024, 
      category: 'embedded',
      technologies: ['STM32H7', 'DMA Optimization', 'Qt Framework', 'React.js', 'MQTT', 'WebSockets', 'Signal Processing'],
      githubUrl: 'https://github.com/tahaaubouhan/stm32h7-signal-generator',
      demoUrl: null,
      status: 'Production Ready',
      complexity: 'Advanced',
      performance: {
        improvement: '25%',
        precision: 'High',
        protocols: 'Multi'
      }
    },
    { 
      id: 3,
      title: "Algorithmes LSTM/GRU Optimisés", 
      description: "Algorithmes LSTM/GRU avec TensorFlow, réduction 40% latence prédiction. Edge computing, embedded AI, solutions Node-RED avec optimisations pour systèmes contraints.", 
      year: 2024, 
      category: 'ai',
      technologies: ['TensorFlow Lite', 'LSTM/GRU', 'Edge Computing', 'Node-RED', 'Python', 'Embedded AI', 'Model Optimization'],
      githubUrl: 'https://github.com/tahaaubouhan/lstm-edge-ai',
      demoUrl: null,
      status: 'Production Ready',
      complexity: 'Advanced',
      performance: {
        latencyReduction: '40%',
        accuracy: '94.5%',
        deployment: 'Edge'
      }
    },
    { 
      id: 4,
      title: "Optimisation Réseau ODB", 
      description: "Solution C/C++ pour transferts multi-niveaux avec sockets TCP/UDP, device drivers cross-platform, réduction latence 30%, memory allocation optimisée et power management.", 
      year: 2023, 
      category: 'software',
      technologies: ['C/C++', 'TCP/UDP Sockets', 'Cross-platform', 'Network Optimization', 'Memory Management', 'Performance Tuning'],
      githubUrl: 'https://github.com/tahaaubouhan/network-optimizer',
      demoUrl: null,
      status: 'Production Ready',
      complexity: 'Advanced',
      performance: {
        optimization: '30%',
        throughput: '100K+ req/s',
        platform: 'Cross-platform'
      }
    },
    { 
      id: 5,
      title: "Application IoT Connectée", 
      description: "Architecture Node.js/Express/React Native équipe 3 développeurs, intégration protocoles IoT, embedded connectivity, APIs RESTful et base de données temps réel.", 
      year: 2023, 
      category: 'software',
      technologies: ['Node.js', 'React Native', 'IoT Protocols', 'REST APIs', 'Express.js', 'Real-time Database', 'WebSocket'],
      githubUrl: 'https://github.com/tahaaubouhan/iot-connected-app',
      demoUrl: 'https://iot-app-demo.netlify.app',
      status: 'Production Ready',
      complexity: 'Intermediate',
      performance: {
        scalability: 'High',
        realTime: 'Yes',
        protocols: 'Multiple'
      }
    },
    { 
      id: 6,
      title: "Compilateur Java Avancé", 
      description: "ANTLR4 analyse syntaxique, génération code assembleur, cross-compilation, optimisations compilateur, méthodologie Agile Scrum et tests unitaires complets.", 
      year: 2023, 
      category: 'software',
      technologies: ['Java', 'ANTLR4', 'Assembly Generation', 'Cross-compilation', 'Compiler Optimization', 'Unit Testing'],
      githubUrl: 'https://github.com/tahaaubouhan/java-compiler',
      demoUrl: null,
      status: 'Production Ready',
      complexity: 'Advanced',
      performance: {
        optimization: 'High',
        compilation: 'Fast',
        platform: 'Multi-target'
      }
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesFilter = skillFilter === 'all' || project.category === skillFilter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleProjects(prev => new Set([...prev, entry.target.dataset.index]));
            }, index * 150);
          }
        });
      },
      { threshold: 0.1 }
    );

    const projectCards = document.querySelectorAll('[data-project-card]');
    projectCards.forEach((card, index) => {
      card.dataset.index = index;
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, [filteredProjects]);

  const filterLabels = {
    all: 'Tous les Projets',
    embedded: 'Systèmes Embarqués',
    software: 'Développement Logiciel',
    ai: 'Intelligence Artificielle'
  };

  return (
    <section id="projects" style={projectsStyles.section} ref={sectionRef}>
      {/* Éléments flottants décoratifs */}
      <div style={projectsStyles.floatingElements} />
      <div style={projectsStyles.floatingElements2} />
      
      <div style={projectsStyles.sectionHeader}>
        <h2 style={projectsStyles.sectionTitle}>Mes Réalisations</h2>
        <p style={projectsStyles.sectionSubtitle}>
          Découvrez mes projets en systèmes embarqués, développement logiciel et intelligence artificielle.
          Chaque projet représente une solution innovante aux défis techniques modernes.
        </p>

        <div style={projectsStyles.controlsContainer}>
          {/* Barre de recherche avancée */}
          <div style={projectsStyles.searchContainer}>
            <Search size={20} style={projectsStyles.searchIcon} />
            <input
              style={projectsStyles.searchInput}
              placeholder="Rechercher par projet, technologie..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={(e) => {
                e.target.style.borderColor = '#3b82f6';
                e.target.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.15)';
                e.target.style.backgroundColor = 'rgba(17, 24, 39, 1)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(75, 85, 99, 0.4)';
                e.target.style.boxShadow = 'none';
                e.target.style.backgroundColor = 'rgba(17, 24, 39, 0.9)';
              }}
            />
          </div>

          {/* Filtres par catégorie */}
          <div style={projectsStyles.filterContainer}>
            {Object.entries(filterLabels).map(([key, label]) => (
              <button 
                key={key}
                onClick={() => setSkillFilter(key)} 
                style={{
                  ...projectsStyles.filterButton,
                  ...(skillFilter === key ? projectsStyles.filterButtonActive : projectsStyles.filterButtonInactive)
                }}
                onMouseEnter={(e) => {
                  if (skillFilter !== key) {
                    e.target.style.backgroundColor = 'rgba(59, 130, 246, 0.1)';
                    e.target.style.color = 'white';
                    e.target.style.transform = 'scale(1.02)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (skillFilter !== key) {
                    e.target.style.backgroundColor = 'transparent';
                    e.target.style.color = '#9ca3af';
                    e.target.style.transform = 'scale(1)';
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grille des projets */}
      <div style={projectsStyles.projectsGrid}>
        {filteredProjects.map((project, index) => (
          <div key={project.id} data-project-card>
            <ProjectCard 
              project={project} 
              setSelectedProject={setSelectedProjectModal}
              delay={index * 100}
            />
          </div>
        ))}
      </div>

      {/* Compteur de projets */}
      <div style={projectsStyles.projectsCount}>
        <strong>{filteredProjects.length}</strong> projet{filteredProjects.length > 1 ? 's' : ''} affiché{filteredProjects.length > 1 ? 's' : ''}
        {searchTerm && ` correspondant à "${searchTerm}"`}
        {skillFilter !== 'all' && ` dans la catégorie "${filterLabels[skillFilter]}"`}
      </div>

      {/* Modal des projets */}
      <ProjectModal 
        selectedProject={selectedProjectModal} 
        setSelectedProject={setSelectedProjectModal} 
      />

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            33% { transform: translateY(-30px) rotate(120deg); }
            66% { transform: translateY(-15px) rotate(240deg); }
          }
        `}
      </style>
    </section>
  );
};

export default ProjectsSection;