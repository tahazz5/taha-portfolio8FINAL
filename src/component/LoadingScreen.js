import React from 'react';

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

export default LoadingScreen;