import React from 'react';
import ExperienceCard from './ExperienceCard';

const ExperienceSection = () => {
  const experienceStyles = {
    section: { marginTop: '4rem' },
    sectionTitle: { fontSize: '1.5rem', fontWeight: '700' },
    experienceGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1rem',
      marginTop: '1rem'
    }
  };

  return (
    <section id="experience" style={experienceStyles.section}>
      <h2 style={experienceStyles.sectionTitle}>Expérience</h2>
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

export default ExperienceSection;
