import React, { useState, useEffect } from 'react';

// ============================================
// ESTILOS GLOBAIS
// ============================================
const GlobalStyles = () => (
  <style>{`
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
      font-size: 16px;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #FFFFFF;
      color: #2D2D2D;
      line-height: 1.5;
      overflow-x: hidden;
      width: 100%;
    }

    @media (max-width: 768px) {
      html {
        font-size: 14px;
      }
    }

    @media (max-width: 480px) {
      html {
        font-size: 13px;
      }
    }

    .container {
      width: 100%;
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 5%;
    }

    @media (max-width: 768px) {
      .container {
        padding: 0 4%;
      }
    }

    section {
      width: 100%;
      overflow-x: hidden;
    }

    img {
      max-width: 100%;
      height: auto;
      display: block;
    }

    button {
      cursor: pointer;
      border: none;
      font-family: inherit;
    }

    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
  `}</style>
);

// ============================================
// HOOK PERSONALIZADO PARA RESPONSIVIDADE
// ============================================
const useResponsive = () => {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setWindowWidth(width);
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
      setIsDesktop(width >= 1024);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { windowWidth, isMobile, isTablet, isDesktop };
};

// ============================================
// FUNÇÕES DOS CTAs
// ============================================

// Função para abrir WhatsApp
const openWhatsApp = (message = 'Olá! Gostaria de mais informações sobre o adestramento.') => {
  const phone = '5511999999999';
  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/${phone}?text=${encodedMessage}`, '_blank');
};

// Função para abrir telefone
const openPhone = () => {
  window.location.href = 'tel:551133333333';
};

// Função para abrir email
const openEmail = () => {
  window.location.href = 'mailto:contato@guardiaocanino.com.br?subject=Orçamento%20Adestramento&body=Olá,%20gostaria%20de%20mais%20informações%20sobre%20o%20adestramento.';
};

// Função para scroll suave até seção
const scrollToSection = (sectionId) => {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

// Função para abrir modal de agendamento
const openScheduleModal = () => {
  alert('📅 Agendamento de Avaliação\n\nEntre em contato pelo WhatsApp para agendar:\n(11) 99999-9999\n\nOu envie um email para: contato@guardiaocanino.com.br');
};

// ============================================
// COMPONENTE HEADER
// ============================================
const Header = () => {
  const { isMobile } = useResponsive();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = !isMenuOpen ? 'hidden' : 'unset';
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const handleNavClick = (sectionId) => {
    closeMenu();
    setTimeout(() => scrollToSection(sectionId), 100);
  };

  const navLinks = [
    { name: 'Início', href: '#home', id: 'home' },
    { name: 'Sobre', href: '#about', id: 'about' },
    { name: 'Benefícios', href: '#benefits', id: 'benefits' },
    { name: 'Serviços', href: '#services', id: 'services' },
    { name: 'Galeria', href: '#gallery', id: 'gallery' },
    { name: 'Depoimentos', href: '#testimonials', id: 'testimonials' },
    { name: 'Contato', href: '#contact', id: 'contact' },
  ];

  const headerStyles = {
    header: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      background: isScrolled ? 'rgba(255,255,255,0.98)' : 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(10px)',
      zIndex: 1000,
      transition: 'all 0.3s ease',
      boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.08)' : '0 1px 3px rgba(0,0,0,0.05)',
    },
    container: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      height: isMobile ? '70px' : '80px',
      width: '100%',
      maxWidth: '1280px',
      margin: '0 auto',
      padding: isMobile ? '0 4%' : '0 5%',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: isMobile ? '8px' : '12px',
      textDecoration: 'none',
      cursor: 'pointer',
    },
    logoIcon: {
      fontSize: isMobile ? '1.5rem' : '2rem',
      background: '#C5A028',
      width: isMobile ? '40px' : '48px',
      height: isMobile ? '40px' : '48px',
      borderRadius: isMobile ? '10px' : '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#1A1A1A',
    },
    logoText: {
      display: 'flex',
      flexDirection: 'column',
    },
    logoTitulo: {
      fontSize: isMobile ? '1rem' : '1.25rem',
      fontWeight: 700,
      color: '#1A1A1A',
      lineHeight: 1.2,
    },
    logoSubtitulo: {
      fontSize: isMobile ? '0.65rem' : '0.75rem',
      color: '#6b7280',
      display: isMobile ? 'none' : 'block',
    },
    hamburger: {
      display: isMobile ? 'flex' : 'none',
      flexDirection: 'column',
      gap: '6px',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      padding: '8px',
      zIndex: 1001,
    },
    hamburgerSpan: {
      width: '28px',
      height: '2px',
      background: '#1A1A1A',
      transition: 'all 0.3s ease',
    },
    navMenu: {
      position: isMobile ? 'fixed' : 'static',
      top: 0,
      right: isMenuOpen ? '0' : '-100%',
      width: isMobile ? '80%' : 'auto',
      maxWidth: isMobile ? '320px' : 'none',
      height: isMobile ? '100vh' : 'auto',
      background: isMobile ? 'white' : 'transparent',
      flexDirection: isMobile ? 'column' : 'row',
      justifyContent: isMobile ? 'center' : 'flex-end',
      alignItems: 'center',
      gap: isMobile ? '40px' : '40px',
      transition: 'right 0.3s ease',
      boxShadow: isMobile ? '-4px 0 20px rgba(0,0,0,0.1)' : 'none',
      display: 'flex',
      zIndex: 1000,
    },
    navLinks: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? '24px' : '32px',
      listStyle: 'none',
    },
    navLink: {
      textDecoration: 'none',
      color: '#2D2D2D',
      fontWeight: 500,
      fontSize: isMobile ? '1.1rem' : '0.95rem',
      transition: 'color 0.3s ease',
      cursor: 'pointer',
    },
    btnNav: {
      background: '#C5A028',
      color: '#1A1A1A',
      padding: isMobile ? '10px 20px' : '10px 24px',
      border: 'none',
      borderRadius: '10px',
      fontWeight: 600,
      fontSize: isMobile ? '0.9rem' : '0.95rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      zIndex: 999,
      display: isMenuOpen && isMobile ? 'block' : 'none',
    },
  };

  return (
    <>
      <header style={headerStyles.header}>
        <div style={headerStyles.container}>
          <div style={headerStyles.logo} onClick={() => scrollToSection('home')}>
            <div style={headerStyles.logoIcon}>
              <img 
                src="/logo.png" 
                alt="K9 Adestramento Logo"
                style={{
                  width: isMobile ? '34px' : '42px',
                  height: isMobile ? '34px' : '42px',
                  objectFit: 'contain'
                }}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '🐕';
                }}
              />
            </div>
            <div style={headerStyles.logoText}>
              <span style={headerStyles.logoTitulo}>K9 Adestramento</span>
              <span style={headerStyles.logoSubtitulo}>Cães de Guarda e Passeio</span>
            </div>
          </div>

          {isMobile && (
            <button style={headerStyles.hamburger} onClick={toggleMenu}>
              <span style={{ ...headerStyles.hamburgerSpan, transform: isMenuOpen ? 'rotate(45deg) translate(6px, 6px)' : 'none' }}></span>
              <span style={{ ...headerStyles.hamburgerSpan, opacity: isMenuOpen ? 0 : 1 }}></span>
              <span style={{ ...headerStyles.hamburgerSpan, transform: isMenuOpen ? 'rotate(-45deg) translate(6px, -6px)' : 'none' }}></span>
            </button>
          )}

          <nav style={headerStyles.navMenu}>
            <ul style={headerStyles.navLinks}>
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    style={headerStyles.navLink} 
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <button style={headerStyles.btnNav} onClick={openScheduleModal}>
              Agendar Avaliação
            </button>
          </nav>
        </div>
      </header>
      <div style={headerStyles.overlay} onClick={closeMenu}></div>
    </>
  );
};

// ============================================
// COMPONENTE HERO
// ============================================
const Hero = () => {
  const { isMobile, isTablet, isDesktop } = useResponsive();

  const styles = {
    section: {
      paddingTop: isMobile ? '100px' : '120px',
      paddingBottom: isMobile ? '60px' : '80px',
      background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F5 100%)',
      width: '100%',
    },
    container: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? '40px' : isTablet ? '40px' : '60px',
      alignItems: 'center',
      width: '100%',
      maxWidth: '1280px',
      margin: '0 auto',
      padding: isMobile ? '0 4%' : '0 5%',
    },
    content: {
      flex: 1,
      textAlign: isMobile ? 'center' : 'left',
    },
    badge: {
      display: 'inline-block',
      background: '#C5A02820',
      padding: isMobile ? '6px 12px' : '8px 16px',
      borderRadius: '50px',
      marginBottom: isMobile ? '16px' : '24px',
    },
    badgeText: {
      color: '#C5A028',
      fontWeight: 600,
      fontSize: isMobile ? '0.75rem' : '0.85rem',
    },
    title: {
      fontSize: isMobile ? '2rem' : isTablet ? '2.5rem' : '3.2rem',
      fontWeight: 800,
      lineHeight: 1.2,
      marginBottom: isMobile ? '16px' : '20px',
      color: '#1A1A1A',
    },
    highlight: {
      color: '#C5A028',
    },
    description: {
      fontSize: isMobile ? '1rem' : '1.1rem',
      color: '#2D2D2D',
      marginBottom: isMobile ? '24px' : '32px',
      lineHeight: 1.6,
    },
    buttons: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? '12px' : '16px',
      justifyContent: isMobile ? 'center' : 'flex-start',
      marginBottom: isMobile ? '32px' : '40px',
    },
    btnPrimary: {
      background: '#C5A028',
      color: '#1A1A1A',
      padding: isMobile ? '12px 24px' : '14px 36px',
      border: 'none',
      borderRadius: '12px',
      fontSize: isMobile ? '0.9rem' : '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    btnSecondary: {
      background: 'transparent',
      color: '#C5A028',
      padding: isMobile ? '12px 24px' : '12px 32px',
      border: '2px solid #C5A028',
      borderRadius: '12px',
      fontSize: isMobile ? '0.9rem' : '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    statsWrapper: {
      width: '100%',
      marginTop: isMobile ? '24px' : '32px',
    },
    statsContainer: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
      gap: isMobile ? '16px' : '24px',
      width: '100%',
    },
    statItem: {
      textAlign: 'center',
      padding: isMobile ? '16px 12px' : '20px 16px',
      background: 'white',
      borderRadius: '20px',
      border: '1px solid #E8C84A',
      transition: 'all 0.3s ease',
    },
    statNumber: {
      display: 'block',
      fontSize: isMobile ? '1.6rem' : isDesktop ? '2rem' : '1.8rem',
      fontWeight: 800,
      color: '#C5A028',
      lineHeight: 1.2,
      marginBottom: '6px',
    },
    statLabel: {
      display: 'block',
      fontSize: isMobile ? '0.8rem' : '0.9rem',
      color: '#2D2D2D',
      fontWeight: 500,
    },
    statIcon: {
      fontSize: isMobile ? '1.5rem' : '1.8rem',
      marginBottom: '8px',
      display: 'block',
    },
    imageWrapper: {
      flex: 1,
      position: 'relative',
    },
    image: {
      width: '100%',
      borderRadius: '24px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    },
    imageBadge: {
      position: 'absolute',
      bottom: isMobile ? '-10px' : '-20px',
      right: isMobile ? 'auto' : '-20px',
      left: isMobile ? '50%' : 'auto',
      transform: isMobile ? 'translateX(-50%)' : 'none',
      background: 'white',
      padding: isMobile ? '8px 16px' : '12px 20px',
      borderRadius: '16px',
      boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
      whiteSpace: 'nowrap',
    },
    imageBadgeText: {
      color: '#C5A028',
      fontWeight: 600,
      fontSize: isMobile ? '0.75rem' : '0.9rem',
    },
  };

  return (
    <section id="home" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.content}>
          <div style={styles.badge}>
            <span style={styles.badgeText}>🏆 Especialista em Cães de Guarda</span>
          </div>
          <h1 style={styles.title}>
            Segurança e Controle com{' '}
            <span style={styles.highlight}>Excelência Profissional</span>
          </h1>
          <p style={styles.description}>
            Adestramento especializado para cães de guarda e serviço de passeio profissional. 
            Transforme seu cão em um protetor leal e equilibrado.
          </p>
          <div style={styles.buttons}>
            <button style={styles.btnPrimary} onClick={openScheduleModal}>
              Agendar Avaliação Gratuita →
            </button>
            <button style={styles.btnSecondary} onClick={() => scrollToSection('services')}>
              Conhecer Serviços
            </button>
          </div>
          
          <div style={styles.statsWrapper}>
            <div style={styles.statsContainer}>
              <div style={styles.statItem}>
                <span style={styles.statIcon}>⏱️</span>
                <strong style={styles.statNumber}>+8 anos</strong>
                <span style={styles.statLabel}>de experiência</span>
              </div>
              <div style={styles.statItem}>
                <span style={styles.statIcon}>🐕</span>
                <strong style={styles.statNumber}>+150</strong>
                <span style={styles.statLabel}>cães treinados</span>
              </div>
              <div style={styles.statItem}>
                <span style={styles.statIcon}>⭐</span>
                <strong style={styles.statNumber}>100%</strong>
                <span style={styles.statLabel}>satisfação garantida</span>
              </div>
            </div>
          </div>
        </div>
        
        <div style={styles.imageWrapper}>
          <img 
            src="/img/cao_olhando.jpg"
            alt="Cão de guarda treinado"
            style={styles.image}
            onError={(e) => {
              e.target.src = "https://placehold.co/600x500/C5A028/1A1A1A?text=K9+Adestramento";
            }}
          />
          <div style={styles.imageBadge}>
            <span style={styles.imageBadgeText}>✓ Treinamento Certificado</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// COMPONENTE ABOUT
// ============================================
const About = () => {
  const { isMobile, isTablet } = useResponsive();

  const styles = {
    section: {
      padding: isMobile ? '50px 0' : '80px 0',
      background: '#FFFFFF',
      width: '100%',
    },
    container: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? '40px' : isTablet ? '40px' : '60px',
      alignItems: 'center',
      width: '100%',
      maxWidth: '1280px',
      margin: '0 auto',
      padding: isMobile ? '0 4%' : '0 5%',
    },
    imageWrapper: {
      flex: 1,
      position: 'relative',
    },
    image: {
      width: '100%',
      borderRadius: '24px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
    },
    imageCard: {
      position: 'absolute',
      bottom: '30px',
      left: isMobile ? '20px' : '30px',
      background: 'white',
      padding: isMobile ? '8px 16px' : '12px 20px',
      borderRadius: '16px',
      boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
    },
    content: {
      flex: 1,
    },
    tag: {
      display: 'inline-block',
      color: '#C5A028',
      fontWeight: 600,
      textTransform: 'uppercase',
      fontSize: isMobile ? '0.7rem' : '0.85rem',
      letterSpacing: '2px',
      marginBottom: '16px',
    },
    title: {
      fontSize: isMobile ? '1.8rem' : isTablet ? '2rem' : '2.2rem',
      fontWeight: 700,
      marginBottom: '20px',
      color: '#1A1A1A',
    },
    paragraph: {
      color: '#2D2D2D',
      marginBottom: '16px',
      lineHeight: 1.7,
      fontSize: isMobile ? '0.95rem' : '1rem',
      textAlign: 'justify',
    },
    features: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
      gap: '12px',
      margin: '24px 0',
    },
    featureItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      fontWeight: 500,
      color: '#1A1A1A',
      fontSize: isMobile ? '0.9rem' : '1rem',
    },
    featureCheck: {
      color: '#C5A028',
      fontWeight: 'bold',
      fontSize: isMobile ? '1rem' : '1.2rem',
    },
    btn: {
      background: '#C5A028',
      color: '#1A1A1A',
      padding: isMobile ? '12px 24px' : '14px 36px',
      border: 'none',
      borderRadius: '12px',
      fontSize: isMobile ? '0.9rem' : '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      marginTop: '16px',
    },
  };

  return (
    <section id="about" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.imageWrapper}>
          <img 
            src="/img/cachorro-mordendo-braco.jpg"
            alt="Adestrador profissional"
            style={styles.image}
            onError={(e) => {
              e.target.src = "https://placehold.co/500x400/C5A028/1A1A1A?text=K9+Adestramento";
            }}
          />
          <div style={styles.imageCard}>
            <span style={{ color: '#C5A028' }}>🏅 Método Certificado</span>
          </div>
        </div>
        <div style={styles.content}>
          <span style={styles.tag}>Sobre Nós</span>
          <h2 style={styles.title}>Especialistas em Cães de Guarda Confiáveis</h2>
          <p style={styles.paragraph}>
            O adestramento de cães de guarda vai além de ensinar comandos básicos. 
            É um processo completo que desenvolve o instinto protetor do animal com controle absoluto.
          </p>
          <p style={styles.paragraph}>
            Diferente de um cão comum, que age por impulso ou medo, um cão treinado 
            sabe exatamente quando agir e quando se manter calmo.
          </p>
          <div style={styles.features}>
            <div style={styles.featureItem}><span style={styles.featureCheck}>✓</span> Treinamento Personalizado</div>
            <div style={styles.featureItem}><span style={styles.featureCheck}>✓</span> Técnicas Positivas</div>
            <div style={styles.featureItem}><span style={styles.featureCheck}>✓</span> Acompanhamento Contínuo</div>
            <div style={styles.featureItem}><span style={styles.featureCheck}>✓</span> Certificação de Conclusão</div>
          </div>
          <button style={styles.btn} onClick={() => scrollToSection('contact')}>
            Conheça Nossa Metodologia →
          </button>
        </div>
      </div>
    </section>
  );
};

// ============================================
// COMPONENTE BENEFITS
// ============================================
const Benefits = () => {
  const { isMobile, isTablet } = useResponsive();

  const benefits = [
    { icon: "🛡️", title: "Segurança 24/7", desc: "Proteção constante para sua família e patrimônio." },
    { icon: "🎯", title: "Controle Total", desc: "Comandos precisos em qualquer situação." },
    { icon: "😌", title: "Tranquilidade", desc: "Menos estresse para você e seu cão." },
    { icon: "🚶", title: "Passeios Seguros", desc: "Caminhadas sem sustos ou reatividade." },
    { icon: "🤝", title: "Socialização", desc: "Convivência harmoniosa com todos." },
    { icon: "⭐", title: "Disciplina", desc: "Comportamento exemplar dentro e fora de casa." }
  ];

  const styles = {
    section: {
      padding: isMobile ? '50px 0' : '80px 0',
      background: '#F5F5F5',
      width: '100%',
    },
    container: {
      width: '100%',
      maxWidth: '1280px',
      margin: '0 auto',
      padding: isMobile ? '0 4%' : '0 5%',
    },
    tag: {
      display: 'block',
      textAlign: 'center',
      color: '#C5A028',
      fontWeight: 600,
      textTransform: 'uppercase',
      fontSize: isMobile ? '0.7rem' : '0.85rem',
      letterSpacing: '2px',
      marginBottom: '16px',
    },
    title: {
      fontSize: isMobile ? '1.8rem' : isTablet ? '2rem' : '2.5rem',
      fontWeight: 700,
      textAlign: 'center',
      marginBottom: '1rem',
      color: '#1A1A1A',
    },
    titleUnderline: {
      content: '""',
      display: 'block',
      width: '80px',
      height: '4px',
      background: '#C5A028',
      margin: '16px auto 0',
      borderRadius: '2px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
      gap: isMobile ? '20px' : '30px',
      marginTop: '50px',
    },
    card: {
      background: '#FFFFFF',
      padding: isMobile ? '30px 20px' : '40px 30px',
      borderRadius: '24px',
      textAlign: 'center',
      transition: 'all 0.3s ease',
      border: '1px solid #E8C84A',
    },
    icon: {
      fontSize: isMobile ? '2.5rem' : '3rem',
      marginBottom: '16px',
    },
    cardTitle: {
      marginBottom: '12px',
      color: '#1A1A1A',
      fontSize: isMobile ? '1.2rem' : '1.3rem',
    },
    cardDesc: {
      color: '#2D2D2D',
      lineHeight: 1.6,
      fontSize: isMobile ? '0.9rem' : '1rem',
    },
  };

  return (
    <section id="benefits" style={styles.section}>
      <div style={styles.container}>
        <span style={styles.tag}>Vantagens Exclusivas</span>
        <h2 style={styles.title}>Por que ter um Cão Treinado?</h2>
        <div style={styles.titleUnderline}></div>
        <div style={styles.grid}>
          {benefits.map((benefit, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.icon}>{benefit.icon}</div>
              <h3 style={styles.cardTitle}>{benefit.title}</h3>
              <p style={styles.cardDesc}>{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// COMPONENTE SERVICES
// ============================================
const Services = () => {
  const { isMobile, isTablet } = useResponsive();

  const services = [
    { icon: "🎓", title: "Cães de Guarda", desc: "Treinamento especializado para proteção residencial e familiar." },
    { icon: "📋", title: "Obediência", desc: "Comandos essenciais e avançados para um cão disciplinado." },
    { icon: "🐕", title: "Passeio Profissional", desc: "Caminhadas estruturadas com socialização e disciplina." },
    { icon: "⚙️", title: "Comportamental", desc: "Correção de agressividade, medo e ansiedade." },
    { icon: "🏃", title: "Agilidade", desc: "Treinamento físico e mental para cães de alta energia." },
    { icon: "👶", title: "Convivência", desc: "Adaptação para lares com crianças, idosos e outros pets." }
  ];

  const styles = {
    section: {
      padding: isMobile ? '50px 0' : '80px 0',
      background: '#FFFFFF',
      width: '100%',
    },
    container: {
      width: '100%',
      maxWidth: '1280px',
      margin: '0 auto',
      padding: isMobile ? '0 4%' : '0 5%',
    },
    tag: {
      display: 'block',
      textAlign: 'center',
      color: '#C5A028',
      fontWeight: 600,
      textTransform: 'uppercase',
      fontSize: isMobile ? '0.7rem' : '0.85rem',
      letterSpacing: '2px',
      marginBottom: '16px',
    },
    title: {
      fontSize: isMobile ? '1.8rem' : isTablet ? '2rem' : '2.5rem',
      fontWeight: 700,
      textAlign: 'center',
      marginBottom: '1rem',
      color: '#1A1A1A',
    },
    titleUnderline: {
      content: '""',
      display: 'block',
      width: '80px',
      height: '4px',
      background: '#C5A028',
      margin: '16px auto 0',
      borderRadius: '2px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
      gap: isMobile ? '20px' : '30px',
      marginTop: '50px',
    },
    card: {
      background: '#F5F5F5',
      padding: isMobile ? '30px 20px' : '40px 30px',
      borderRadius: '24px',
      transition: 'all 0.3s ease',
      border: '1px solid #E8C84A',
    },
    icon: {
      fontSize: isMobile ? '2rem' : '2.5rem',
      marginBottom: '16px',
    },
    cardTitle: {
      marginBottom: '12px',
      color: '#1A1A1A',
      fontSize: isMobile ? '1.2rem' : '1.3rem',
    },
    cardDesc: {
      color: '#2D2D2D',
      marginBottom: '16px',
      lineHeight: 1.6,
      fontSize: isMobile ? '0.9rem' : '1rem',
    },
    btn: {
      background: 'transparent',
      color: '#C5A028',
      border: 'none',
      fontWeight: 600,
      cursor: 'pointer',
      fontSize: isMobile ? '0.85rem' : '0.9rem',
    },
  };

  return (
    <section id="services" style={styles.section}>
      <div style={styles.container}>
        <span style={styles.tag}>O Que Oferecemos</span>
        <h2 style={styles.title}>Serviços Especializados</h2>
        <div style={styles.titleUnderline}></div>
        <div style={styles.grid}>
          {services.map((service, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.icon}>{service.icon}</div>
              <h3 style={styles.cardTitle}>{service.title}</h3>
              <p style={styles.cardDesc}>{service.desc}</p>
              <button style={styles.btn} onClick={() => openWhatsApp(`Olá! Gostaria de mais informações sobre o serviço: ${service.title}`)}>
                Saiba Mais →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// COMPONENTE GALLERY (8 IMAGENS)
// ============================================
const Gallery = () => {
  const { isMobile, isTablet } = useResponsive();

  const images = [
    { id: 1, title: "Comando de Proteção", category: "Guarda" },
    { id: 2, title: "Passeio Controlado", category: "Passeio" },
    { id: 3, title: "Obediência Avançada", category: "Treinamento" },
    { id: 4, title: "Socialização", category: "Comportamento" },
    { id: 5, title: "Patrulhamento", category: "Guarda" },
    { id: 6, title: "Foco e Disciplina", category: "Treinamento" },
    { id: 7, title: "Proteção Familiar", category: "Guarda" },
    { id: 8, title: "Passeio Urbano", category: "Passeio" }
  ];

  const styles = {
    section: {
      padding: isMobile ? '50px 0' : '80px 0',
      background: '#F5F5F5',
      width: '100%',
    },
    container: {
      width: '100%',
      maxWidth: '1280px',
      margin: '0 auto',
      padding: isMobile ? '0 4%' : '0 5%',
    },
    tag: {
      display: 'block',
      textAlign: 'center',
      color: '#C5A028',
      fontWeight: 600,
      textTransform: 'uppercase',
      fontSize: isMobile ? '0.7rem' : '0.85rem',
      letterSpacing: '2px',
      marginBottom: '16px',
    },
    title: {
      fontSize: isMobile ? '1.8rem' : isTablet ? '2rem' : '2.5rem',
      fontWeight: 700,
      textAlign: 'center',
      marginBottom: '1rem',
      color: '#1A1A1A',
    },
    titleUnderline: {
      content: '""',
      display: 'block',
      width: '80px',
      height: '4px',
      background: '#C5A028',
      margin: '16px auto 0',
      borderRadius: '2px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
      gap: isMobile ? '16px' : '24px',
      marginTop: '50px',
    },
    item: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '20px',
      cursor: 'pointer',
      aspectRatio: '4/3',
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.5s ease',
    },
    overlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'linear-gradient(to top, #1A1A1A, transparent)',
      padding: isMobile ? '16px' : '24px',
      transition: 'transform 0.3s ease',
    },
    category: {
      display: 'inline-block',
      background: '#C5A028',
      color: '#1A1A1A',
      fontSize: isMobile ? '0.65rem' : '0.7rem',
      padding: '4px 12px',
      borderRadius: '20px',
      marginBottom: '8px',
      fontWeight: 600,
    },
    imageTitle: {
      color: 'white',
      fontSize: isMobile ? '0.85rem' : '1rem',
      margin: 0,
    },
  };

  return (
    <section id="gallery" style={styles.section}>
      <div style={styles.container}>
        <span style={styles.tag}>Nossos Resultados</span>
        <h2 style={styles.title}>Galeria de Treinamentos</h2>
        <div style={styles.titleUnderline}></div>
        <div style={styles.grid}>
          {images.map((img) => (
            <div key={img.id} style={styles.item}>
              <img 
                src={`/img/gallery${img.id}.jpg`}
                alt={img.title}
                style={styles.image}
                onError={(e) => {
                  e.target.src = `https://placehold.co/400x300/C5A028/1A1A1A?text=${img.title.replace(/ /g, '+')}`;
                }}
              />
              <div style={styles.overlay}>
                <span style={styles.category}>{img.category}</span>
                <h4 style={styles.imageTitle}>{img.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// COMPONENTE TESTIMONIALS
// ============================================
const Testimonials = () => {
  const { isMobile, isTablet } = useResponsive();

  const testimonials = [
    { name: "Roberto Almeida", location: "São Paulo, SP", text: "Meu pastor alemão era reativo e inseguro. Após o treinamento, se tornou um guardião confiável. A tranquilidade não tem preço!", rating: 5, img: "https://randomuser.me/api/portraits/men/1.jpg" },
    { name: "Camila Ferreira", location: "Rio de Janeiro, RJ", text: "Em 2 meses, minha labradora parou de puxar a guia e se tornou muito mais calma. Equipe excepcional!", rating: 5, img: "https://randomuser.me/api/portraits/women/1.jpg" },
    { name: "Fernando Mendes", location: "Belo Horizonte, MG", text: "Profissionais sérios e comprometidos. Meu rottweiler agora obedece comandos mesmo na presença de estranhos.", rating: 5, img: "https://randomuser.me/api/portraits/men/2.jpg" }
  ];

  const styles = {
    section: {
      padding: isMobile ? '50px 0' : '80px 0',
      background: '#FFFFFF',
      width: '100%',
    },
    container: {
      width: '100%',
      maxWidth: '1280px',
      margin: '0 auto',
      padding: isMobile ? '0 4%' : '0 5%',
    },
    tag: {
      display: 'block',
      textAlign: 'center',
      color: '#C5A028',
      fontWeight: 600,
      textTransform: 'uppercase',
      fontSize: isMobile ? '0.7rem' : '0.85rem',
      letterSpacing: '2px',
      marginBottom: '16px',
    },
    title: {
      fontSize: isMobile ? '1.8rem' : isTablet ? '2rem' : '2.5rem',
      fontWeight: 700,
      textAlign: 'center',
      marginBottom: '1rem',
      color: '#1A1A1A',
    },
    titleUnderline: {
      content: '""',
      display: 'block',
      width: '80px',
      height: '4px',
      background: '#C5A028',
      margin: '16px auto 0',
      borderRadius: '2px',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
      gap: isMobile ? '20px' : '30px',
      marginTop: '50px',
    },
    card: {
      background: '#F5F5F5',
      padding: isMobile ? '25px' : '30px',
      borderRadius: '24px',
      border: '1px solid #E8C84A',
      transition: 'all 0.3s ease',
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      marginBottom: '20px',
    },
    avatar: {
      width: isMobile ? '50px' : '60px',
      height: isMobile ? '50px' : '60px',
      borderRadius: '50%',
      objectFit: 'cover',
    },
    headerInfo: {
      flex: 1,
    },
    name: {
      color: '#1A1A1A',
      marginBottom: '4px',
      fontSize: isMobile ? '1rem' : '1.1rem',
    },
    location: {
      fontSize: isMobile ? '0.75rem' : '0.85rem',
      color: '#6b7280',
    },
    rating: {
      color: '#C5A028',
      fontSize: isMobile ? '0.85rem' : '1rem',
      marginBottom: '15px',
    },
    text: {
      color: '#2D2D2D',
      lineHeight: 1.7,
      fontStyle: 'italic',
      fontSize: isMobile ? '0.9rem' : '1rem',
    },
  };

  return (
    <section id="testimonials" style={styles.section}>
      <div style={styles.container}>
        <span style={styles.tag}>Depoimentos Reais</span>
        <h2 style={styles.title}>O que nossos clientes dizem</h2>
        <div style={styles.titleUnderline}></div>
        <div style={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={i} style={styles.card}>
              <div style={styles.header}>
                <img src={t.img} alt={t.name} style={styles.avatar} />
                <div style={styles.headerInfo}>
                  <h4 style={styles.name}>{t.name}</h4>
                  <span style={styles.location}>{t.location}</span>
                </div>
              </div>
              <div style={styles.rating}>★★★★★</div>
              <p style={styles.text}>"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// COMPONENTE CTA
// ============================================
const CTA = () => {
  const { isMobile, isTablet } = useResponsive();

  const styles = {
    section: {
      padding: isMobile ? '50px 20px' : '80px 0',
      background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)',
      textAlign: 'center',
      width: '100%',
    },
    container: {
      width: '100%',
      maxWidth: '1280px',
      margin: '0 auto',
      padding: isMobile ? '0 4%' : '0 5%',
    },
    title: {
      color: '#FFFFFF',
      fontSize: isMobile ? '1.8rem' : isTablet ? '2rem' : '2.5rem',
      fontWeight: 700,
      marginBottom: '20px',
    },
    description: {
      maxWidth: '700px',
      margin: '0 auto 40px auto',
      fontSize: isMobile ? '1rem' : '1.1rem',
      color: 'rgba(255,255,255,0.9)',
    },
    buttons: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? '16px' : '20px',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: '40px',
    },
    btnPrimary: {
      background: '#C5A028',
      color: '#1A1A1A',
      padding: isMobile ? '14px 28px' : '16px 40px',
      border: 'none',
      borderRadius: '12px',
      fontSize: isMobile ? '0.9rem' : '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      width: isMobile ? '100%' : 'auto',
      maxWidth: isMobile ? '280px' : 'none',
    },
    btnSecondary: {
      background: 'transparent',
      color: '#C5A028',
      padding: isMobile ? '14px 28px' : '16px 40px',
      border: '2px solid #C5A028',
      borderRadius: '12px',
      fontSize: isMobile ? '0.9rem' : '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      width: isMobile ? '100%' : 'auto',
      maxWidth: isMobile ? '280px' : 'none',
    },
    guarantee: {
      color: 'rgba(255,255,255,0.8)',
      fontSize: isMobile ? '0.8rem' : '0.9rem',
    },
    guaranteeSpan: {
      color: '#C5A028',
      fontWeight: 'bold',
    },
  };

  return (
    <section id="contact" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Pronto para Transformar seu Melhor Amigo?</h2>
        <p style={styles.description}>
          Agende uma avaliação gratuita e descubra como podemos transformar seu cão 
          em um guardião confiável. Invista na segurança da sua família.
        </p>
        <div style={styles.buttons}>
          <button style={styles.btnPrimary} onClick={() => openWhatsApp('Olá! Gostaria de falar com o adestrador sobre o treinamento do meu cão.')}>
            📞 Fale com o Adestrador
          </button>
          <button style={styles.btnSecondary} onClick={() => openWhatsApp('Olá! Gostaria de solicitar um orçamento para adestramento.')}>
            📱 WhatsApp (11) 99999-9999
          </button>
        </div>
        <div style={styles.guarantee}>
          <span style={styles.guaranteeSpan}>✓</span> Avaliação sem compromisso • 
          <span style={styles.guaranteeSpan}> ✓</span> Orçamento personalizado • 
          <span style={styles.guaranteeSpan}> ✓</span> Garantia de satisfação
        </div>
      </div>
    </section>
  );
};

// ============================================
// COMPONENTE FOOTER
// ============================================
const Footer = () => {
  const { isMobile } = useResponsive();

  const styles = {
    footer: {
      background: '#1A1A1A',
      color: '#9ca3af',
      paddingTop: isMobile ? '40px' : '60px',
      width: '100%',
      borderTop: '4px solid #C5A028',
    },
    container: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: isMobile ? '30px' : '40px',
      width: '100%',
      maxWidth: '1280px',
      margin: '0 auto',
      padding: isMobile ? '0 4% 30px' : '0 5% 40px',
    },
    logoArea: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '20px',
      justifyContent: isMobile ? 'center' : 'flex-start',
      cursor: 'pointer',
    },
    logoIcon: {
      fontSize: '2rem',
      background: '#C5A028',
      width: '48px',
      height: '48px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#1A1A1A',
    },
    logoText: {
      textAlign: isMobile ? 'center' : 'left',
    },
    logoTitulo: {
      color: '#FFFFFF',
      marginBottom: '4px',
      fontSize: '1.1rem',
    },
    logoDesc: {
      fontSize: '0.75rem',
      color: '#9ca3af',
    },
    sectionTitle: {
      color: '#FFFFFF',
      marginBottom: '16px',
      fontSize: isMobile ? '1rem' : '1.1rem',
      textAlign: isMobile ? 'center' : 'left',
    },
    text: {
      marginBottom: '10px',
      lineHeight: 1.6,
      fontSize: isMobile ? '0.85rem' : '0.9rem',
      textAlign: isMobile ? 'center' : 'left',
      color: '#9ca3af',
    },
    clickable: {
      cursor: 'pointer',
      transition: 'color 0.3s ease',
    },
    social: {
      display: 'flex',
      gap: '15px',
      justifyContent: isMobile ? 'center' : 'flex-start',
    },
    socialItem: {
      cursor: 'pointer',
      transition: 'color 0.3s ease',
      color: '#9ca3af',
    },
    bottom: {
      borderTop: '1px solid #2D2D2D',
      padding: '25px 0',
      textAlign: 'center',
    },
    bottomText: {
      fontSize: isMobile ? '0.75rem' : '0.85rem',
      marginBottom: '8px',
      color: '#9ca3af',
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div>
          <div style={styles.logoArea} onClick={() => scrollToSection('home')}>
            <div style={styles.logoIcon}>🐕</div>
            <div style={styles.logoText}>
              <h3 style={styles.logoTitulo}>K9 Adestramento</h3>
              <p style={styles.logoDesc}>Cães de Guarda e Passeio</p>
            </div>
          </div>
          <p style={styles.text}>PROTEÇÃO • DISCIPLINA • CONFIANÇA</p>
        </div>
        
        <div>
          <h4 style={styles.sectionTitle}>Contato Rápido</h4>
          <p style={{ ...styles.text, ...styles.clickable }} onClick={() => openWhatsApp('Olá! Gostaria de mais informações.')}>
            📱 WhatsApp: (11) 99999-9999
          </p>
          <p style={{ ...styles.text, ...styles.clickable }} onClick={openPhone}>
            📞 Telefone: (11) 3333-3333
          </p>
          <p style={{ ...styles.text, ...styles.clickable }} onClick={openEmail}>
            ✉️ Email: contato@k9adestramento.com.br
          </p>
        </div>
        
        <div>
          <h4 style={styles.sectionTitle}>Atendimento</h4>
          <p style={styles.text}>📍 São Paulo - SP e Região</p>
          <p style={styles.text}>🕐 Seg-Sex: 8h às 19h</p>
          <p style={styles.text}>🕐 Sábado: 8h às 13h</p>
        </div>
        
        <div>
          <h4 style={styles.sectionTitle}>Siga-nos</h4>
          <div style={styles.social}>
            <span style={styles.socialItem} onClick={() => window.open('https://instagram.com', '_blank')}>📷 Instagram</span>
            <span style={styles.socialItem} onClick={() => window.open('https://facebook.com', '_blank')}>📘 Facebook</span>
            <span style={styles.socialItem} onClick={() => window.open('https://twitter.com', '_blank')}>🐦 Twitter</span>
          </div>
        </div>
      </div>
      
      <div style={styles.bottom}>
        <div style={{ width: '100%', maxWidth: '1280px', margin: '0 auto', padding: '0 5%' }}>
          <p style={styles.bottomText}>© 2024 K9 Adestramento - Todos os direitos reservados.</p>
          <p style={styles.bottomText}>PROTEÇÃO • DISCIPLINA • CONFIANÇA</p>
        </div>
      </div>
    </footer>
  );
};

// ============================================
// COMPONENTE PRINCIPAL APP
// ============================================
function App() {
  return (
    <>
      <GlobalStyles />
      <Header />
      <Hero />
      <About />
      <Benefits />
      <Services />
      <Gallery />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

export default App;