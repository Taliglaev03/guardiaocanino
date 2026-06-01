import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section id="contact" className="cta-section">
      <div className="container cta-container">
        <h2>Pronto para Transformar seu Melhor Amigo?</h2>
        <p>
          Agende uma avaliação gratuita e descubra como podemos transformar seu cão 
          em um guardião confiável. Invista na segurança e tranquilidade da sua família.
        </p>
        <div className="cta-buttons">
          <button className="btn-primary btn-large">📞 Fale com o Adestrador</button>
          <button className="btn-secondary btn-large">📱 WhatsApp (11) 99999-9999</button>
        </div>
        <div className="cta-guarantee">
          <span>✓</span> Avaliação sem compromisso • <span>✓</span> Orçamento personalizado • <span>✓</span> Garantia de satisfação
        </div>
      </div>
    </section>
  );
};

export default CTA;