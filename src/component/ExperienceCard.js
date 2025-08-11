import React from 'react';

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

export default ExperienceCard;