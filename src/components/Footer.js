import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <div className="footer-logo">
            <span>🦮</span>
            <div>
              <h3>Guardião Canino</h3>
              <p>Adestramento Profissional</p>
            </div>
          </div>
          <p>Transformando cães em guardiões confiáveis desde 2016.</p>
        </div>
        
        <div className="footer-section">
          <h4>Contato Rápido</h4>
          <p>📱 WhatsApp: (11) 99999-9999</p>
          <p>📞 Telefone: (11) 3333-3333</p>
          <p>✉️ Email: contato@guardiaocanino.com.br</p>
        </div>
        
        <div className="footer-section">
          <h4>Atendimento</h4>
          <p>📍 São Paulo - SP e Região</p>
          <p>🕐 Seg-Sex: 8h às 19h</p>
          <p>🕐 Sábado: 8h às 13h</p>
        </div>
        
        <div className="footer-section">
          <h4>Siga-nos</h4>
          <div className="footer-social">
            <span>📷 Instagram</span>
            <span>📘 Facebook</span>
            <span>🐦 Twitter</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>© 2024 Guardião Canino - Todos os direitos reservados.</p>
          <p>Segurança, controle e tranquilidade para sua família.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;