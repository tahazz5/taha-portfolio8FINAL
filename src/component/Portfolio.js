import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronDown, Code, Cpu, Brain, Wifi, Github, Linkedin, Mail, 
  MapPin, Phone, Play, ExternalLink, Download, Star, GitBranch, 
  Award, Target, CheckCircle, Terminal, Activity, Layers, Shield, 
  Rocket, Settings, Database, Monitor, Smartphone, Cloud, Zap,
  TrendingUp, Users, Calendar
} from 'lucide-react';

// ========================= STYLES =========================
const globalStyles = {
  container: {
    position: 'relative',
    minHeight: '100vh',
    background: 'linear-gradient(to bottom, #1f2937, #374151)',
    color: 'white',
    overflowX: 'hidden',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  canvas: {
    pointerEvents: 'none',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -10
  },
  section: {
    marginTop: '4rem'
  },
  sectionTitle: {
    fontSize: '1.5rem',
    fontWeight: '700'
  },
  main: {
    padding: '0 2rem 8rem'
  },
  footer: {
    padding: '2rem',
    textAlign: 'center',
    fontSize: '0.875rem',
    color: '#9ca3af'
  }
};

// ========================= LOADING COMPONENT =========================
const LoadingScreen = ({ isLoading }) => {
  const loadingStyles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(17, 24, 39, 0.9)'
    }
  };

  if (!isLoading) return null;
  
  return (
    <div style={loadingStyles.overlay}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '1.875rem', fontWeight: '700' }}>Chargement…</div>
        <div style={{ fontSize: '0.875rem', color: '#9ca3af', marginTop: '0.5rem' }}>
          Portfolio en cours d'initialisation
        </div>
      </div>
    </div>
  );
};

// ========================= NAVIGATION COMPONENT =========================
const Navigation = ({ activeSection, setActiveSection }) => {
  const navStyles = {
    header: {
      padding: '1.5rem 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
    },
    logoText: {
      borderRadius: '6px',
      background: 'rgba(255, 255, 255, 0.1)',
      padding: '0.5rem 0.75rem',
      fontWeight: '600'
    },
    nav: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
    },
    navButton: {
      padding: '0.5rem 0.75rem',
      borderRadius: '6px',
      transition: 'all 0.2s',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: 'transparent',
      color: 'rgba(255, 255, 255, 0.8)'
    },
    navButtonActive: {
      backgroundColor: 'white',
      color: '#1f2937'
    },
    primaryButton: {
      padding: '0.5rem 0.75rem',
      borderRadius: '6px',
      backgroundColor: '#2563eb',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
      marginLeft: '1rem'
    }
  };

  const NavButton = ({ id, label }) => (
    <button
      onClick={() => setActiveSection(id)}
      style={{
        ...navStyles.navButton,
        ...(activeSection === id ? navStyles.navButtonActive : {})
      }}
    >
      {label}
    </button>
  );

  return (
    <header style={navStyles.header}>
      <div style={navStyles.logo}>
        <div style={navStyles.logoText}>Votre Nom</div>
        <div style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
          Engineer • Embedded • AI
        </div>
      </div>

      <nav style={navStyles.nav}>
        <NavButton id="home" label="Home" />
        <NavButton id="projects" label="Projets" />
        <NavButton id="skills" label="Compétences" />
        <NavButton id="experience" label="Expérience" />
        <NavButton id="contact" label="Contact" />
        <button 
          style={navStyles.primaryButton}
          onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
        >
          Télécharger CV
        </button>
      </nav>
    </header>
  );
};

// ========================= HERO SECTION COMPONENT =========================
const HeroSection = ({ setActiveSection, setShowTerminal }) => {
  const heroStyles = {
    heroGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '2rem',
      alignItems: 'center',
      paddingTop: '3rem'
    },
    heroTitle: {
      fontSize: 'clamp(2rem, 5vw, 3rem)',
      fontWeight: '700',
      lineHeight: '1.1',
      marginBottom: '1rem'
    },
    heroDescription: {
      color: '#d1d5db',
      maxWidth: '600px',
      lineHeight: '1.6'
    },
    buttonGroup: {
      display: 'flex',
      gap: '0.75rem',
      marginTop: '1.5rem'
    },
    greenButton: {
      padding: '0.5rem 1rem',
      borderRadius: '6px',
      backgroundColor: '#16a34a',
      color: 'white',
      border: 'none',
      cursor: 'pointer'
    },
    grayButton: {
      padding: '0.5rem 1rem',
      borderRadius: '6px',
      backgroundColor: '#374151',
      color: 'white',
      border: 'none',
      cursor: 'pointer'
    },
    socialLinks: {
      display: 'flex',
      gap: '1rem',
      marginTop: '1.5rem'
    },
    socialLink: {
      color: '#9ca3af',
      cursor: 'pointer',
      transition: 'color 0.2s'
    },
    overviewCard: {
      background: 'linear-gradient(135deg, #374151, #4b5563)',
      padding: '1.5rem',
      borderRadius: '1rem',
      border: '1px solid rgba(255, 255, 255, 0.05)'
    },
    metricsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1rem',
      marginTop: '1rem'
    },
    metricCard: {
      padding: '1rem',
      backgroundColor: '#111827',
      borderRadius: '6px'
    }
  };

  return (
    <section style={{ paddingTop: '3rem' }} id="home">
      <div style={heroStyles.heroGrid}>
        <div>
          <h1 style={heroStyles.heroTitle}>
            Ingénieur Systèmes Embarqués & IA
          </h1>
          <p style={heroStyles.heroDescription}>
            Conception de firmwares temps réel, optimisation DMA sur STM32, et déploiement de modèles ML optimisés pour l'edge.
          </p>

          <div style={heroStyles.buttonGroup}>
            <button 
              style={heroStyles.greenButton}
              onClick={() => setActiveSection('projects')}
            >
              Voir mes projets
            </button>
            <button 
              style={heroStyles.grayButton}
              onClick={() => setShowTerminal(s => !s)}
            >
              Terminal
            </button>
          </div>

          <div style={heroStyles.socialLinks}>
            <Github style={heroStyles.socialLink} />
            <Linkedin style={heroStyles.socialLink} />
            <Mail style={heroStyles.socialLink} />
          </div>
        </div>

        <div>
          <div style={heroStyles.overviewCard}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Aperçu rapide</h3>
            <div style={heroStyles.metricsGrid}>
              <div style={heroStyles.metricCard}>
                <div style={{ fontSize: '0.875rem', color: '#9ca3af' }}>Uptime</div>
                <div style={{ fontWeight: '700', color: 'white' }}>99.9%</div>
              </div>
              <div style={heroStyles.metricCard}>
                <div style={{ fontSize: '0.875rem', color: '#9ca3af' }}>Latency</div>
                <div style={{ fontWeight: '700', color: 'white' }}>&lt;1ms</div>
              </div>
              <div style={heroStyles.metricCard}>
                <div style={{ fontSize: '0.875rem', color: '#9ca3af' }}>Accuracy</div>
                <div style={{ fontWeight: '700', color: 'white' }}>94.5%</div>
              </div>
              <div style={heroStyles.metricCard}>
                <div style={{ fontSize: '0.875rem', color: '#9ca3af' }}>Devices</div>
                <div style={{ fontWeight: '700', color: 'white' }}>1000+</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ========================= PROJECT DEMO COMPONENT =========================
const ProjectDemo = ({ project, setSelectedProject }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [liveMetrics, setLiveMetrics] = useState({ cpu: 0, memory: 0, network: 0 });

  const projectStyles = {
    projectCard: {
      backgroundColor: '#1f2937',
      borderRadius: '12px',
      padding: '1.5rem',
      border: '1px solid rgba(59, 130, 246, 0.1)'
    },
    projectHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between'
    },
    projectControls: {
      display: 'flex',
      gap: '0.5rem'
    },
    controlButton: {
      padding: '0.5rem',
      borderRadius: '6px',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    playButton: { backgroundColor: '#16a34a' },
    stopButton: { backgroundColor: '#dc2626' },
    codeButton: { backgroundColor: '#7c3aed' },
    externalButton: { backgroundColor: '#374151' },
    metricsDisplay: {
      marginTop: '1rem',
      backgroundColor: '#111827',
      padding: '0.75rem',
      borderRadius: '6px',
      border: '1px solid rgba(34, 197, 94, 0.2)'
    },
    metricsRow: {
      display: 'flex',
      gap: '1rem'
    },
    codeDisplay: {
      marginTop: '1rem',
      backgroundColor: '#000',
      color: '#22c55e',
      padding: '0.75rem',
      borderRadius: '6px',
      overflow: 'auto',
      maxHeight: '240px',
      fontSize: '0.875rem',
      fontFamily: 'monospace'
    }
  };

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setLiveMetrics({
          cpu: Math.floor(Math.random() * 30) + 70,
          memory: Math.floor(Math.random() * 20) + 60,
          network: Math.floor(Math.random() * 40) + 50
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div style={projectStyles.projectCard}>
      <div style={projectStyles.projectHeader}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'white' }}>
            {project?.title || 'Project'}
          </h3>
          <p style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
            {project?.year} • {project?.category?.toUpperCase() || 'N/A'}
          </p>
        </div>

        <div style={projectStyles.projectControls}>
          <button 
            onClick={() => setIsPlaying(!isPlaying)} 
            style={{
              ...projectStyles.controlButton,
              ...(isPlaying ? projectStyles.stopButton : projectStyles.playButton)
            }}
          >
            {isPlaying ? '⏸' : <Play size={16} color="white" />}
          </button>
          <button 
            onClick={() => setShowCode(!showCode)} 
            style={{...projectStyles.controlButton, ...projectStyles.codeButton}}
          >
            <Code size={16} color="white" />
          </button>
          <button 
            onClick={() => setSelectedProject(project)} 
            style={{...projectStyles.controlButton, ...projectStyles.externalButton}}
          >
            <ExternalLink size={16} color="white" />
          </button>
        </div>
      </div>

      <p style={{ color: '#d1d5db', marginTop: '1rem' }}>{project?.description}</p>

      {isPlaying && (
        <div style={projectStyles.metricsDisplay}>
          <div style={projectStyles.metricsRow}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>CPU</div>
              <div style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
                {liveMetrics.cpu}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>MEM</div>
              <div style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
                {liveMetrics.memory}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>NET</div>
              <div style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>
                {liveMetrics.network} kb/s
              </div>
            </div>
          </div>
        </div>
      )}

      {showCode && project?.codeSnippet && (
        <pre style={projectStyles.codeDisplay}>
          <code>{project.codeSnippet}</code>
        </pre>
      )}
    </div>
  );
};

// ========================= PROJECTS SECTION COMPONENT =========================
const ProjectsSection = ({ skillFilter, setSkillFilter, setSelectedProject }) => {
  const projectsStyles = {
    sectionHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    filterButtons: {
      display: 'flex',
      gap: '0.5rem'
    },
    filterButton: {
      padding: '0.25rem 0.75rem',
      borderRadius: '4px',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      color: 'white'
    },
    filterButtonActive: {
      backgroundColor: 'white',
      color: '#1f2937'
    },
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '1.5rem',
      marginTop: '1.5rem'
    }
  };

  const projects = [
    { 
      title: "Système d'Exploitation Temps Réel", 
      description: "Kernel préemptif complet avec scheduler optimisé pour applications critiques temps réel.", 
      year: 2024, 
      category: 'embedded', 
      codeSnippet: `// RTOS Task Scheduler
void vTaskScheduler(void) {
    TCB_t *pxCurrentTCB;
    
    taskENTER_CRITICAL();
    pxCurrentTCB = pxReadyTasksLists[uxTopReadyPriority].pxNext;
    listREMOVE_ITEM(&(pxCurrentTCB->xGenericListItem));
    taskEXIT_CRITICAL();
    
    vPortSwitchContext(pxCurrentTCB);
}` 
    },
    { 
      title: "Générateur de Signaux STM32H7", 
      description: "Signal haute précision avec DMA et optimisations temps réel pour applications industrielles.", 
      year: 2024, 
      category: 'embedded', 
      codeSnippet: `// DMA Configuration for High-Speed Signal Generation
HAL_StatusTypeDef ConfigureDMA_HighSpeed(void) {
    hdma.Instance = DMA1_Stream0;
    hdma.Init.Channel = DMA_CHANNEL_0;
    hdma.Init.Direction = DMA_MEMORY_TO_PERIPH;
    hdma.Init.PeriphInc = DMA_PINC_DISABLE;
    hdma.Init.MemInc = DMA_MINC_ENABLE;
    hdma.Init.PeriphDataAlignment = DMA_PDATAALIGN_HALFWORD;
    hdma.Init.MemDataAlignment = DMA_MDATAALIGN_HALFWORD;
    hdma.Init.Mode = DMA_CIRCULAR;
    hdma.Init.Priority = DMA_PRIORITY_VERY_HIGH;
    
    return HAL_DMA_Init(&hdma);
}` 
    },
    { 
      title: "Système de Prédiction LSTM/GRU", 
      description: "Modèles d'IA optimisés pour prédiction temps réel sur systèmes embarqués edge.", 
      year: 2024, 
      category: 'ai', 
      codeSnippet: `# Optimized LSTM for Edge Deployment
import tensorflow as tf
import numpy as np

class EdgeLSTM:
    def __init__(self, units=64, quantize=True):
        self.model = tf.keras.Sequential([
            tf.keras.layers.LSTM(units, return_sequences=True),
            tf.keras.layers.Dropout(0.2),
            tf.keras.layers.LSTM(units//2),
            tf.keras.layers.Dense(1, activation='linear')
        ])
        
        if quantize:
            self.model = self.quantize_model()
    
    def quantize_model(self):
        converter = tf.lite.TFLiteConverter.from_keras_model(self.model)
        converter.optimizations = [tf.lite.Optimize.DEFAULT]
        return converter.convert()` 
    },
    { 
      title: "Optimisation Réseau ODB", 
      description: "Optimisations réseau hautes-performances avec protocoles personnalisés et gestion mémoire avancée.", 
      year: 2023, 
      category: 'software', 
      codeSnippet: `// High-Performance Network Optimizer
class NetworkOptimizer {
private:
    std::unique_ptr<MemoryPool> pool_;
    std::atomic<uint64_t> packet_count_{0};
    
public:
    void optimizePacketFlow(const PacketBuffer& buffer) {
        auto optimized = pool_->allocate<OptimizedPacket>();
        
        // Zero-copy optimization
        optimized->header = buffer.getHeader();
        optimized->payload = std::move(buffer.getPayload());
        
        // Custom protocol optimization
        if (optimized->header.protocol == CUSTOM_PROTO) {
            applyCustomOptimization(*optimized);
        }
        
        packet_count_.fetch_add(1, std::memory_order_relaxed);
        forwardPacket(std::move(optimized));
    }
};` 
    }
  ];

  const filteredProjects = skillFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === skillFilter);

  return (
    <section id="projects" style={globalStyles.section}>
      <div style={projectsStyles.sectionHeader}>
        <h2 style={globalStyles.sectionTitle}>Projets</h2>
        <div style={projectsStyles.filterButtons}>
          {['all', 'embedded', 'software', 'ai'].map(filter => (
            <button 
              key={filter}
              onClick={() => setSkillFilter(filter)} 
              style={{
                ...projectsStyles.filterButton,
                ...(skillFilter === filter ? projectsStyles.filterButtonActive : {})
              }}
            >
              {filter === 'all' ? 'Tous' : filter === 'embedded' ? 'Embarqué' : filter === 'software' ? 'Software' : 'AI'}
            </button>
          ))}
        </div>
      </div>

      <div style={projectsStyles.projectsGrid}>
        {filteredProjects.map((project, index) => (
          <ProjectDemo 
            key={index}
            project={project} 
            setSelectedProject={setSelectedProject}
          />
        ))}
      </div>
    </section>
  );
};

// ========================= SKILL BAR COMPONENT =========================
const SkillBar = ({ name, level = 50, Icon }) => {
  const skillStyles = {
    skillBar: {
      marginTop: '0.75rem'
    },
    skillBarHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      fontSize: '0.875rem'
    },
    skillBarTrack: {
      width: '100%',
      backgroundColor: 'rgba(255, 255, 255, 0.05)',
      height: '8px',
      borderRadius: '4px',
      marginTop: '0.5rem',
      overflow: 'hidden'
    },
    skillBarFill: {
      height: '8px',
      borderRadius: '4px',
      background: 'linear-gradient(90deg, #60a5fa, #8b5cf6)'
    }
  };

  return (
    <div style={skillStyles.skillBar}>
      <div style={skillStyles.skillBarHeader}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Icon size={16} color="#d1d5db" />
          <span>{name}</span>
        </div>
        <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{level}%</div>
      </div>
      <div style={skillStyles.skillBarTrack}>
        <div 
          style={{
            ...skillStyles.skillBarFill,
            width: `${level}%`
          }}
        />
      </div>
    </div>
  );
};

// ========================= SKILLS SECTION COMPONENT =========================
const SkillsSection = () => {
  const skillsStyles = {
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      marginTop: '1.5rem'
    },
    skillCard: {
      backgroundColor: '#111827',
      padding: '1rem',
      borderRadius: '6px'
    }
  };

  return (
    <section id="skills" style={globalStyles.section}>
      <h2 style={globalStyles.sectionTitle}>Compétences</h2>
      <div style={skillsStyles.skillsGrid}>
        <div style={skillsStyles.skillCard}>
          <h3 style={{ fontWeight: '600' }}>Embedded</h3>
          <SkillBar name="STM32/ARM Cortex" level={95} Icon={Cpu} />
          <SkillBar name="C/C++ Embedded" level={92} Icon={Code} />
          <SkillBar name="FreeRTOS/RTOS" level={88} Icon={Settings} />
        </div>

        <div style={skillsStyles.skillCard}>
          <h3 style={{ fontWeight: '600' }}>Software</h3>
          <SkillBar name="System Programming" level={90} Icon={Database} />
          <SkillBar name="Network Programming" level={85} Icon={Wifi} />
          <SkillBar name="Full-Stack" level={88} Icon={Monitor} />
        </div>

        <div style={skillsStyles.skillCard}>
          <h3 style={{ fontWeight: '600' }}>AI & DSP</h3>
          <SkillBar name="Deep Learning" level={88} Icon={TrendingUp} />
          <SkillBar name="Edge AI" level={90} Icon={Zap} />
          <SkillBar name="Signal Processing" level={87} Icon={Activity} />
        </div>
      </div>
    </section>
  );
};

// ========================= EXPERIENCE CARD COMPONENT =========================
const ExperienceCard = ({ company, position, period, description }) => {
  const experienceStyles = {
    experienceCard: {
      backgroundColor: '#111827',
      padding: '1rem',
      borderRadius: '6px'
    }
  };

  return (
    <div style={experienceStyles.experienceCard}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
            {company} • {period}
          </div>
          <div style={{ fontWeight: '600', marginTop: '0.25rem' }}>
            {position}
          </div>
        </div>
      </div>
      <p style={{ marginTop: '0.75rem', color: '#d1d5db' }}>{description}</p>
    </div>
  );
};

// ========================= EXPERIENCE SECTION COMPONENT =========================
const ExperienceSection = () => {
  const experienceStyles = {
    experienceGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1rem',
      marginTop: '1rem'
    }
  };

  return (
    <section id="experience" style={globalStyles.section}>
      <h2 style={globalStyles.sectionTitle}>Expérience</h2>
      <div style={experienceStyles.experienceGrid}>
        <ExperienceCard 
          company="Enedis" 
          position="Stagiaire Ingénieur Firmware" 
          period="Avril - Septembre 2024" 
          description="Développement d'un générateur de signaux haute précision sur STM32H7 avec optimisations DMA et contraintes temps réel strictes." 
        />
        <ExperienceCard 
          company="OCP Group" 
          position="Stagiaire Assistant Ingénieur" 
          period="Juin - Septembre 2023" 
          description="Conception et déploiement de modèles LSTM/GRU optimisés pour applications edge computing avec contraintes énergétiques." 
        />
      </div>
    </section>
  );
};

// ========================= CONTACT SECTION COMPONENT =========================
const ContactSection = () => {
  const contactStyles = {
    contactGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1.5rem',
      marginTop: '1.5rem'
    },
    contactCard: {
      backgroundColor: '#111827',
      padding: '1.5rem',
      borderRadius: '6px'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem'
    },
    input: {
      width: '100%',
      padding: '0.5rem',
      borderRadius: '4px',
      backgroundColor: '#1f2937',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      color: 'white',
      fontSize: '0.875rem'
    },
    textarea: {
      width: '100%',
      padding: '0.5rem',
      borderRadius: '4px',
      backgroundColor: '#1f2937',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      color: 'white',
      fontSize: '0.875rem',
      resize: 'vertical',
      minHeight: '100px'
    }
  };

  return (
    <section id="contact" style={{ ...globalStyles.section, marginBottom: '6rem' }}>
      <h2 style={globalStyles.sectionTitle}>Contact</h2>
      <div style={contactStyles.contactGrid}>
        <div style={contactStyles.contactCard}>
          <h3 style={{ fontWeight: '600' }}>Coordonnées</h3>
          <div style={{ marginTop: '0.5rem' }}>
            <p style={{ color: '#9ca3af', marginTop: '0.5rem' }}>
              <MapPin size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
              Grenoble, France
            </p>
            <p style={{ color: '#9ca3af', marginTop: '0.25rem' }}>
              <Mail size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
              email@example.com
            </p>
            <p style={{ color: '#9ca3af', marginTop: '0.25rem' }}>
              <Phone size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
              +33 6 00 00 00 00
            </p>
          </div>
        </div>
        
        <div style={contactStyles.contactCard}>
          <h3 style={{ fontWeight: '600' }}>Envoyer un message</h3>
          <form 
            style={contactStyles.form}
            onSubmit={(e) => { 
              e.preventDefault(); 
              alert('Message envoyé (simulation)'); 
            }}
          >
            <input 
              style={contactStyles.input}
              placeholder="Nom" 
              type="text"
            />
            <input 
              style={contactStyles.input}
              placeholder="Email" 
              type="email"
            />
            <textarea 
              style={contactStyles.textarea}
              placeholder="Message"
              rows={4}
            />
            <div style={{ marginTop: '0.75rem' }}>
              <button 
                type="submit" 
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                Envoyer
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

// ========================= TERMINAL COMPONENT =========================
const TerminalComponent = ({ showTerminal, setShowTerminal, terminalText }) => {
  const terminalStyles = {
    terminal: {
      position: 'fixed',
      right: '2rem',
      bottom: '2rem',
      width: '384px',
      backgroundColor: 'rgba(0, 0, 0, 0.95)',
      borderRadius: '6px',
      padding: '1rem',
      border: '1px solid rgba(34, 197, 94, 0.2)',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      zIndex: 40
    },
    terminalHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '0.5rem'
    },
    terminalPrompt: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    terminalContent: {
      fontSize: '0.875rem',
      color: '#22c55e',
      fontFamily: 'monospace',
      whiteSpace: 'pre-wrap',
      maxHeight: '220px',
      overflow: 'auto'
    },
    closeButton: {
      color: '#9ca3af',
      cursor: 'pointer',
      background: 'none',
      border: 'none',
      fontSize: '1rem'
    }
  };

  if (!showTerminal) return null;

  return (
    <div style={terminalStyles.terminal}>
      <div style={terminalStyles.terminalHeader}>
        <div style={terminalStyles.terminalPrompt}>
          <Terminal size={16} color="#22c55e" />
          <div style={{ fontSize: '0.875rem', color: '#22c55e', fontFamily: 'monospace' }}>
            embedded@device:~$
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button 
            onClick={() => { setShowTerminal(false); }}
            style={terminalStyles.closeButton}
          >
            Fermer
          </button>
        </div>
      </div>
      <pre style={terminalStyles.terminalContent}>{terminalText}</pre>
    </div>
  );
};

// ========================= PROJECT MODAL COMPONENT =========================
const ProjectModal = ({ selectedProject, setSelectedProject }) => {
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
      backgroundColor: 'rgba(0, 0, 0, 0.6)'
    },
    modalContent: {
      width: '100%',
      maxWidth: '896px',
      backgroundColor: '#111827',
      borderRadius: '8px',
      padding: '1.5rem',
      margin: '2rem'
    },
    modalHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    closeButton: {
      color: '#9ca3af',
      cursor: 'pointer',
      background: 'none',
      border: 'none',
      fontSize: '1rem'
    }
  };

  if (!selectedProject) return null;

  return (
    <div style={modalStyles.modal}>
      <div style={modalStyles.modalContent}>
        <div style={modalStyles.modalHeader}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>
            {selectedProject.title}
          </h3>
          <button 
            onClick={() => setSelectedProject(null)}
            style={modalStyles.closeButton}
          >
            Fermer
          </button>
        </div>

        <p style={{ color: '#d1d5db', marginTop: '1rem' }}>
          {selectedProject.description}
        </p>

        {selectedProject.metrics && (
          <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            {Object.entries(selectedProject.metrics).map(([k, v]) => (
              <div key={k} style={{ backgroundColor: '#1f2937', padding: '0.75rem', borderRadius: '6px' }}>
                <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{k}</div>
                <div style={{ fontWeight: '700' }}>{v}</div>
              </div>
            ))}
          </div>
        )}

        {selectedProject.codeSnippet && (
          <pre style={{
            marginTop: '1rem',
            backgroundColor: '#000',
            color: '#22c55e',
            padding: '0.75rem',
            borderRadius: '6px',
            overflow: 'auto',
            maxHeight: '300px',
            fontSize: '0.875rem',
            fontFamily: 'monospace'
          }}>
            <code>{selectedProject.codeSnippet}</code>
          </pre>
        )}
      </div>
    </div>
  );
};

// ========================= ANIMATED BACKGROUND COMPONENT =========================
const AnimatedBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    const particles = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 1,
        o: Math.random() * 0.5 + 0.2
      });
    }

    let rafId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, idx) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.globalAlpha = p.o;
        ctx.fillStyle = '#60a5fa';
        ctx.fill();
        ctx.globalAlpha = 1;

        for (let j = idx + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(59,130,246, ${0.12 - dist/1200})`;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });
      rafId = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => { width = canvas.width = window.innerWidth; height = canvas.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(rafId); window.removeEventListener('resize', onResize); };
  }, []);

  return <canvas ref={canvasRef} style={globalStyles.canvas} />;
};

// ========================= FOOTER COMPONENT =========================
const Footer = () => {
  return (
    <footer style={globalStyles.footer}>
      © {new Date().getFullYear()} — Tous droits réservés
    </footer>
  );
};

// ========================= MAIN APP COMPONENT =========================
export default function App() {
  // State management
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [skillFilter, setSkillFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [showTerminal, setShowTerminal] = useState(false);
  const [terminalText, setTerminalText] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Loading animation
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

  // Terminal simulation
  useEffect(() => {
    if (showTerminal) {
      setTerminalText('');
      const commands = [
        '> Initializing embedded system...',
        '> Loading STM32 firmware...',
        '> Connecting to sensors... [OK]',
        '> DMA optimization: +25% performance',
        '> AI models loaded successfully',
        '> Real-time system ready',
        '> RTOS scheduler: Active',
        '> IoT protocols: MQTT, Zigbee, CAN',
        '> All systems operational ✓'
      ];

      let i = 0;
      const typeWriter = () => {
        if (i < commands.length) {
          setTerminalText(prev => prev + commands[i] + '\n');
          i++;
          setTimeout(typeWriter, 500);
        }
      };
      typeWriter();
    }
  }, [showTerminal]);

  return (
    <div style={globalStyles.container}>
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
      <main style={globalStyles.main}>
        {/* Hero Section */}
        <HeroSection 
          setActiveSection={setActiveSection} 
          setShowTerminal={setShowTerminal} 
        />

        {/* Projects Section */}
        <ProjectsSection 
          skillFilter={skillFilter} 
          setSkillFilter={setSkillFilter} 
          setSelectedProject={setSelectedProject} 
        />

        {/* Skills Section */}
        <SkillsSection />

        {/* Experience Section */}
        <ExperienceSection />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Terminal Component */}
      <TerminalComponent 
        showTerminal={showTerminal} 
        setShowTerminal={setShowTerminal} 
        terminalText={terminalText} 
      />

      {/* Project Modal */}
      <ProjectModal 
        selectedProject={selectedProject} 
        setSelectedProject={setSelectedProject} 
      />
    </div>
  );
}