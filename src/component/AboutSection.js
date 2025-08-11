import React from 'react';
import { GraduationCap, Briefcase, Zap, Cpu, Brain, Code2, CircuitBoard, MapPin, Mail, Phone } from 'lucide-react';

const AboutSection = () => {
  const embeddedSkills = [
    { name: 'C/C++', icon: Code2 },
    { name: 'STM32/ARM', icon: Cpu },
    { name: 'FreeRTOS', icon: CircuitBoard },
    { name: 'Embedded Linux', icon: CircuitBoard },
    { name: 'Device Drivers', icon: CircuitBoard },
    { name: 'Bootloader Dev', icon: Cpu },
    { name: 'UART/SPI/I2C', icon: CircuitBoard },
    { name: 'Bare-metal Programming', icon: Cpu }
  ];

  const softwareSkills = [
    { name: 'Java', icon: Code2 },
    { name: 'Python', icon: Code2 },
    { name: 'JavaScript', icon: Code2 },
    { name: 'Node.js', icon: Code2 },
    { name: 'React/React Native', icon: Code2 },
    { name: 'Qt Framework', icon: Code2 }
  ];

  const aiSkills = [
    { name: 'TensorFlow Lite', icon: Brain },
    { name: 'MQTT/Zigbee', icon: Zap },
    { name: 'Real-time Systems', icon: Zap },
    { name: 'Edge Computing', icon: Brain }
  ];

  const SkillCard = ({ title, icon: Icon, color, skills }) => (
    <div style={styles.card}>
      <div style={styles.cardHeader}>
        <Icon size={26} color={color} />
        <h3 style={styles.cardTitle}>{title}</h3>
      </div>
      <div style={styles.skillsGrid}>
        {skills.map((skill, idx) => (
          <div key={idx} style={{ ...styles.skillItem, borderColor: color }}>
            <skill.icon size={16} color={color} />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="about" style={styles.section}>
      <h2 style={styles.sectionTitle}>À Propos</h2>

      {/* Intro */}
      <div style={styles.introCard}>
        <h3 style={styles.introTitle}>Taha Aubouhan</h3>
        <p style={styles.introText}>
          Ingénieur systèmes embarqués spécialisé en firmware development, real-time systems et embedded AI.
          Expertise en développement full-stack et optimisation de systèmes contraints pour l'IoT et l'edge computing.
        </p>
        <div style={styles.contactInfo}>
          <div style={styles.contactItem}><MapPin size={16} /> Grenoble, France</div>
          <div style={styles.contactItem}><Mail size={16} /> tahaaubouhan@gmail.com</div>
          <div style={styles.contactItem}><Phone size={16} /> +33 6 65 74 44 25</div>
        </div>
      </div>

      {/* Grid */}
      <div style={styles.grid}>
        {/* Formation */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <GraduationCap size={26} color="#60a5fa" />
            <h3 style={styles.cardTitle}>Formation</h3>
          </div>
          <div style={styles.cardContent}>
            <div style={styles.experienceItem}>
              <h4 style={styles.expTitle}>Grenoble INP-Phelma</h4>
              <p style={styles.expDate}>MSc Systèmes Embarqués et Objets Connectés (2021-2025)</p>
              <p>Embedded Systems Design, RTOS, Device Drivers, DSP, Embedded AI...</p>
            </div>
            <div>
              <h4 style={styles.expTitle}>CPGE - Mathématiques/Physique (MP)</h4>
              <p style={styles.expDate}>Classes Préparatoires (2019-2021)</p>
              <p>Mathématiques appliquées, Physique, Électronique, Algorithmique</p>
            </div>
          </div>
        </div>

        {/* Expériences */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <Briefcase size={26} color="#10b981" />
            <h3 style={styles.cardTitle}>Expériences</h3>
          </div>
          <div style={styles.cardContent}>
            <div style={styles.experienceItem}>
              <h4 style={styles.expTitle}>Stagiaire Ingénieur Firmware</h4>
              <p style={styles.expDate}>Enedis • Avril - Septembre 2024</p>
              <p>Générateur de signaux sur STM32H7, interfaces Qt et React.js/Node.js. Optimisation 25% via DMA...</p>
            </div>
            <div>
              <h4 style={styles.expTitle}>Stagiaire Assistant Ingénieur</h4>
              <p style={styles.expDate}>OCP Group • Juin - Septembre 2023</p>
              <p>Algorithmes LSTM/GRU avec TensorFlow, réduction 40% latence prédiction. Edge computing...</p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <SkillCard title="Embedded Systems" icon={Cpu} color="#10b981" skills={embeddedSkills} />
        <SkillCard title="Software & Web Development" icon={Code2} color="#3b82f6" skills={softwareSkills} />
        <SkillCard title="AI & IoT Protocols" icon={Brain} color="#8b5cf6" skills={aiSkills} />
      </div>
    </section>
  );
};

const styles = {
  section: { marginTop: '4rem' },
  sectionTitle: { fontSize: '1.5rem', fontWeight: '700', color: 'white' },
  grid: {
    display: 'grid',
    gap: '1.5rem',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    marginTop: '1.5rem'
  },
  card: {
    backgroundColor: '#1f2937',
    border: '1px solid rgba(59, 130, 246, 0.1)',
    borderRadius: '12px',
    padding: '1.5rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    cursor: 'default'
  },
  cardHeader: { display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' },
  cardTitle: { fontSize: '1.125rem', fontWeight: '600', color: 'white' },
  cardContent: { color: '#d1d5db', fontSize: '0.875rem', lineHeight: 1.6 },
  skillItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem',
    backgroundColor: '#111827',
    border: '1px solid transparent',
    borderRadius: '6px',
    fontSize: '0.875rem',
    color: '#d1d5db'
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
    gap: '0.5rem'
  },
  introCard: {
    backgroundColor: '#111827',
    border: '1px solid rgba(59, 130, 246, 0.1)',
    padding: '2rem',
    borderRadius: '12px',
    textAlign: 'center',
    marginTop: '1.5rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
  },
  introTitle: { fontSize: '1.5rem', fontWeight: '700', color: 'white', marginBottom: '1rem' },
  introText: { fontSize: '1.125rem', color: '#d1d5db', lineHeight: 1.7, maxWidth: '800px', margin: '0 auto' },
  contactInfo: { display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1.5rem', flexWrap: 'wrap' },
  contactItem: { display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9ca3af', fontSize: '0.875rem' },
  experienceItem: { marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' },
  expTitle: { color: 'white', fontWeight: '600', marginBottom: '0.25rem' },
  expDate: { color: '#9ca3af', fontSize: '0.875rem', marginBottom: '0.5rem' }
};

export default AboutSection;
