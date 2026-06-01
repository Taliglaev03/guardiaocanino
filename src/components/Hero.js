import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>🏆 Especialista em Cães de Guarda</span>
          </div>
          <h1>
            Segurança e Controle com{' '}
            <span className="hero-highlight">Excelência Profissional</span>
          </h1>
          <p>
            Adestramento especializado para cães de guarda e serviço de passeio profissional. 
            Transforme seu cão em um protetor leal e equilibrado, trazendo tranquilidade para toda família.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Agendar Avaliação Gratuita →</button>
            <button className="btn-secondary">Conhecer Serviços</button>
          </div>
          <div className="hero-stats">
            <div>
              <strong>+8 anos</strong>
              <span>de experiência</span>
            </div>
            <div>
              <strong>+150</strong>
              <span>cães treinados</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>técnicas positivas</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          {/* 🖼️ IMAGEM 1: Cão em postura de guarda profissional */}
          <img 
            src="https://images.pexels.com/photos/162978/dog-rottweiler-rottweiler-portrait-dog-breed-162978.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="Cão de guarda treinado em postura profissional"
          />
          <div className="hero-image-badge">
            <span>✓ Treinamento Certificado</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;