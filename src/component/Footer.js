import React from 'react';

const Footer = () => {
  const footerStyles = {
    footer: {
      padding: '2rem',
      textAlign: 'center',
      fontSize: '0.875rem',
      color: '#9ca3af'
    }
  };

  return (
    <footer style={footerStyles.footer}>
      © {new Date().getFullYear()} — Tous droits réservés
    </footer>
  );
};

export default Footer