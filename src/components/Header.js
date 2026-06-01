import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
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

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#about' },
    { name: 'Benefícios', href: '#benefits' },
    { name: 'Serviços', href: '#services' },
    { name: 'Galeria', href: '#gallery' },
    { name: 'Depoimentos', href: '#testimonials' },
    { name: 'Contato', href: '#contact' },
  ];

  return (
    <>
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container header-container">
          <div className="logo">
            <a href="#home" onClick={closeMenu}>
              {/* 🖼️ LOGO: Substitua pelo caminho da sua logo */}
              <div className="logo-icon">🦮</div>
              <div className="logo-text">
                <span className="logo-title">Guardião Canino</span>
                <span className="logo-subtitle">Adestramento Profissional</span>
              </div>
            </a>
          </div>

          <button 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`} 
            onClick={toggleMenu}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <ul className="nav-links">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} onClick={closeMenu}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="nav-buttons">
              <button className="btn-nav">Agendar Avaliação</button>
            </div>
          </nav>
        </div>
      </header>
      {isMenuOpen && <div className="overlay" onClick={closeMenu}></div>}
    </>
  );
};

export default Header;