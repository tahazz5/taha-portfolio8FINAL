import React, { useState } from 'react';
import { MapPin, Mail, Phone, Send, MessageCircle, User, AtSign, Linkedin, Github } from 'lucide-react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  const contactStyles = {
    section: { 
      marginTop: '4rem', 
      marginBottom: '6rem',
      position: 'relative'
    },
    sectionTitle: { 
      fontSize: '1.5rem', 
      fontWeight: '700',
      textAlign: 'center',
      marginBottom: '1rem'
    },
    subtitle: {
      textAlign: 'center',
      color: '#9ca3af',
      fontSize: '1.1rem',
      marginBottom: '3rem',
      maxWidth: '600px',
      margin: '0 auto 3rem'
    },
    contactGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: '2rem',
      marginTop: '2rem'
    },
    contactCard: {
      backgroundColor: '#1f2937',
      padding: '2rem',
      borderRadius: '16px',
      border: '1px solid rgba(59, 130, 246, 0.1)',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden'
    },
    contactCardHover: {
      transform: 'translateY(-5px)',
      borderColor: 'rgba(59, 130, 246, 0.3)',
      boxShadow: '0 20px 40px rgba(59, 130, 246, 0.1)'
    },
    cardGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05))',
      opacity: 0,
      transition: 'opacity 0.3s ease'
    },
    cardHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '1.5rem'
    },
    cardIcon: {
      padding: '1rem',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)'
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: '700',
      color: 'white'
    },
    contactInfo: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      position: 'relative',
      zIndex: 1
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1rem',
      backgroundColor: 'rgba(17, 24, 39, 0.6)',
      borderRadius: '12px',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    },
    contactItemHover: {
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      transform: 'translateX(5px)'
    },
    contactIcon: {
      padding: '0.75rem',
      borderRadius: '8px',
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      color: '#60a5fa'
    },
    socialIcons: {
      display: 'flex',
      gap: '1rem',
      marginTop: '1.5rem',
      justifyContent: 'center'
    },
    socialIcon: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '50px',
      height: '50px',
      borderRadius: '12px',
      cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      border: '2px solid rgba(75, 85, 99, 0.3)'
    },
    linkedinIcon: {
      backgroundColor: 'rgba(10, 102, 194, 0.1)',
      borderColor: 'rgba(10, 102, 194, 0.3)',
      color: '#0a66c2'
    },
    linkedinIconHover: {
      backgroundColor: '#0a66c2',
      borderColor: '#0a66c2',
      color: 'white',
      transform: 'translateY(-3px) scale(1.05)',
      boxShadow: '0 10px 25px rgba(10, 102, 194, 0.4)'
    },
    githubIcon: {
      backgroundColor: 'rgba(51, 51, 51, 0.1)',
      borderColor: 'rgba(75, 85, 99, 0.3)',
      color: '#f3f4f6'
    },
    githubIconHover: {
      backgroundColor: '#333333',
      borderColor: '#333333',
      color: 'white',
      transform: 'translateY(-3px) scale(1.05)',
      boxShadow: '0 10px 25px rgba(51, 51, 51, 0.4)'
    },
    socialLabel: {
      textAlign: 'center',
      marginTop: '1rem',
      color: '#9ca3af',
      fontSize: '0.875rem',
      fontWeight: '500'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      position: 'relative',
      zIndex: 1
    },
    inputGroup: {
      position: 'relative'
    },
    input: {
      width: '100%',
      padding: '1rem 1rem 1rem 3rem',
      borderRadius: '12px',
      backgroundColor: 'rgba(17, 24, 39, 0.8)',
      border: '2px solid rgba(75, 85, 99, 0.3)',
      color: 'white',
      fontSize: '0.875rem',
      transition: 'all 0.3s ease',
      outline: 'none'
    },
    inputFocus: {
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(17, 24, 39, 0.9)',
      boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.1)'
    },
    inputIcon: {
      position: 'absolute',
      left: '1rem',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#9ca3af',
      transition: 'color 0.3s ease'
    },
    textarea: {
      width: '100%',
      padding: '1rem 1rem 1rem 3rem',
      borderRadius: '12px',
      backgroundColor: 'rgba(17, 24, 39, 0.8)',
      border: '2px solid rgba(75, 85, 99, 0.3)',
      color: 'white',
      fontSize: '0.875rem',
      resize: 'vertical',
      minHeight: '120px',
      transition: 'all 0.3s ease',
      outline: 'none',
      fontFamily: 'inherit'
    },
    submitButton: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.75rem',
      padding: '1rem 2rem',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1rem',
      fontWeight: '600',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)',
      position: 'relative',
      overflow: 'hidden'
    },
    submitButtonHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 12px 30px rgba(59, 130, 246, 0.4)'
    },
    submitButtonDisabled: {
      opacity: 0.7,
      cursor: 'not-allowed',
      transform: 'none'
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleContactClick = (type, value) => {
    switch(type) {
      case 'location':
        navigator.clipboard.writeText('Grenoble, France').then(() => {
          alert('📍 Localisation copiée dans le presse-papier !');
        }).catch(() => {
          alert('📍 Localisation : Grenoble, France');
        });
        break;
      case 'email':
        navigator.clipboard.writeText('tahaaubouhan@gmail.com').then(() => {
          alert('📧 Email copié dans le presse-papier !');
        }).catch(() => {
          alert('📧 Email : tahaaubouhan@gmail.com');
        });
        break;
      case 'phone':
        navigator.clipboard.writeText('+33 6 65 74 44 25').then(() => {
          alert('📞 Numéro copié dans le presse-papier !');
        }).catch(() => {
          alert('📞 Téléphone : +33 6 65 74 44 25');
        });
        break;
      default:
        break;
    }
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert('Veuillez remplir tous les champs');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulation d'envoi
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert(`Message envoyé avec succès !\n\nNom: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
    
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" style={contactStyles.section}>
      <h2 style={contactStyles.sectionTitle}>Contactez-moi</h2>
      <p style={contactStyles.subtitle}>
        Prêt à collaborer sur votre prochain projet ? Discutons de vos besoins en systèmes embarqués et IA.
      </p>
      
      <div style={contactStyles.contactGrid}>
        {/* Carte Coordonnées */}
        <div 
          style={{
            ...contactStyles.contactCard,
            ...(hoveredCard === 'info' ? contactStyles.contactCardHover : {})
          }}
          onMouseEnter={() => setHoveredCard('info')}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div 
            style={{
              ...contactStyles.cardGlow,
              opacity: hoveredCard === 'info' ? 1 : 0
            }}
          />
          
          <div style={contactStyles.cardHeader}>
            <div style={contactStyles.cardIcon}>
              <MessageCircle size={24} color="white" />
            </div>
            <h3 style={contactStyles.cardTitle}>Informations de Contact</h3>
          </div>
          
          <div style={contactStyles.contactInfo}>
            <div 
              style={contactStyles.contactItem}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, contactStyles.contactItemHover)}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(17, 24, 39, 0.6)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
              onClick={() => handleContactClick('location')}
            >
              <div style={contactStyles.contactIcon}>
                <MapPin size={20} />
              </div>
              <div>
                <div style={{ fontWeight: '600', color: 'white' }}>Localisation</div>
                <div style={{ color: '#9ca3af', fontSize: '0.875rem' }}>Grenoble, France</div>
              </div>
            </div>
            
            <div 
              style={contactStyles.contactItem}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, contactStyles.contactItemHover)}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(17, 24, 39, 0.6)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
              onClick={() => handleContactClick('email')}
            >
              <div style={contactStyles.contactIcon}>
                <Mail size={20} />
              </div>
              <div>
                <div style={{ fontWeight: '600', color: 'white' }}>Email</div>
                <div style={{ color: '#9ca3af', fontSize: '0.875rem' }}>tahaaubouhan@gmail.com</div>
              </div>
            </div>
            
            <div 
              style={contactStyles.contactItem}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, contactStyles.contactItemHover)}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(17, 24, 39, 0.6)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
              onClick={() => handleContactClick('phone')}
            >
              <div style={contactStyles.contactIcon}>
                <Phone size={20} />
              </div>
              <div>
                <div style={{ fontWeight: '600', color: 'white' }}>Téléphone</div>
                <div style={{ color: '#9ca3af', fontSize: '0.875rem' }}>+33 6 65 74 44 25</div>
              </div>
            </div>
          </div>

          {/* Réseaux Sociaux - Sans redirection */}
          <div style={contactStyles.socialLabel}>
            Réseaux sociaux
          </div>
          <div style={contactStyles.socialIcons}>
            <a 
              href="https://www.linkedin.com/in/taha-aubouhan-234a9326a/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...contactStyles.socialIcon,
                ...contactStyles.linkedinIcon,
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => Object.assign(e.target.style, contactStyles.linkedinIconHover)}
              onMouseLeave={(e) => {
                Object.assign(e.target.style, {
                  backgroundColor: 'rgba(10, 102, 194, 0.1)',
                  borderColor: 'rgba(10, 102, 194, 0.3)',
                  color: '#0a66c2',
                  transform: 'translateY(0) scale(1)',
                  boxShadow: 'none'
                });
              }}
              title="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            
            <a 
              href="https://github.com/tahazz5"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                ...contactStyles.socialIcon,
                ...contactStyles.githubIcon,
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => Object.assign(e.target.style, contactStyles.githubIconHover)}
              onMouseLeave={(e) => {
                Object.assign(e.target.style, {
                  backgroundColor: 'rgba(51, 51, 51, 0.1)',
                  borderColor: 'rgba(75, 85, 99, 0.3)',
                  color: '#f3f4f6',
                  transform: 'translateY(0) scale(1)',
                  boxShadow: 'none'
                });
              }}
              title="GitHub"
            >
              <Github size={24} />
            </a>
          </div>
        </div>
        
        {/* Carte Formulaire */}
        <div 
          style={{
            ...contactStyles.contactCard,
            ...(hoveredCard === 'form' ? contactStyles.contactCardHover : {})
          }}
          onMouseEnter={() => setHoveredCard('form')}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div 
            style={{
              ...contactStyles.cardGlow,
              opacity: hoveredCard === 'form' ? 1 : 0
            }}
          />
          
          <div style={contactStyles.cardHeader}>
            <div style={contactStyles.cardIcon}>
              <Send size={24} color="white" />
            </div>
            <h3 style={contactStyles.cardTitle}>Envoyez un Message</h3>
          </div>
          
          <div style={contactStyles.form}>
            <div style={contactStyles.inputGroup}>
              <User 
                size={18} 
                style={{
                  ...contactStyles.inputIcon,
                  color: formData.name ? '#3b82f6' : '#9ca3af'
                }} 
              />
              <input 
                style={contactStyles.input}
                placeholder="Votre nom"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                onFocus={(e) => Object.assign(e.target.style, contactStyles.inputFocus)}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(75, 85, 99, 0.3)';
                  e.target.style.backgroundColor = 'rgba(17, 24, 39, 0.8)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            
            <div style={contactStyles.inputGroup}>
              <AtSign 
                size={18} 
                style={{
                  ...contactStyles.inputIcon,
                  color: formData.email ? '#3b82f6' : '#9ca3af'
                }} 
              />
              <input 
                style={contactStyles.input}
                placeholder="Votre email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                onFocus={(e) => Object.assign(e.target.style, contactStyles.inputFocus)}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(75, 85, 99, 0.3)';
                  e.target.style.backgroundColor = 'rgba(17, 24, 39, 0.8)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            
            <div style={contactStyles.inputGroup}>
              <MessageCircle 
                size={18} 
                style={{
                  ...contactStyles.inputIcon,
                  top: '1.5rem',
                  color: formData.message ? '#3b82f6' : '#9ca3af'
                }} 
              />
              <textarea 
                style={contactStyles.textarea}
                placeholder="Votre message..."
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={4}
                onFocus={(e) => Object.assign(e.target.style, contactStyles.inputFocus)}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(75, 85, 99, 0.3)';
                  e.target.style.backgroundColor = 'rgba(17, 24, 39, 0.8)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            
            <button 
              type="button" 
              disabled={isSubmitting}
              onClick={handleSubmit}
              style={{
                ...contactStyles.submitButton,
                ...(isSubmitting ? contactStyles.submitButtonDisabled : {})
              }}
              onMouseEnter={(e) => {
                if (!isSubmitting) {
                  Object.assign(e.target.style, contactStyles.submitButtonHover);
                }
              }}
              onMouseLeave={(e) => {
                if (!isSubmitting) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.3)';
                }
              }}
            >
              {isSubmitting ? (
                <>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }} />
                  <span>Envoi en cours...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span>Envoyer le Message</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </section>
  );
};

export default ContactSection;