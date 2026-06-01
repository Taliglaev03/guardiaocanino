import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about-container">
          <div className="about-image">
            {/* 🖼️ IMAGEM 2: Adestrador profissional com cão */}
            <img 
              src="https://images.pexels.com/photos/2387960/pexels-photo-2387960.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Adestrador profissional treinando cão"
            />
            <div className="about-image-card">
              <span>🏅 Método Certificado</span>
            </div>
          </div>
          <div className="about-content">
            <span className="about-tag">Sobre Nós</span>
            <h2>Especialistas em Transformar Cães em Guardiões Confiáveis</h2>
            <p>
              O adestramento de cães de guarda vai além de ensinar comandos básicos. 
              É um processo completo que desenvolve o instinto protetor do animal, aliado 
              ao controle absoluto necessário para uma convivência segura.
            </p>
            <p>
              Diferente de um cão comum, que pode agir por impulso ou medo, um cão treinado 
              sabe exatamente quando agir e quando se manter calmo. Nosso método combina 
              técnicas avançadas com respeito ao bem-estar animal.
            </p>
            <div className="about-features">
              <div>
                <span>✓</span> Treinamento Personalizado
              </div>
              <div>
                <span>✓</span> Técnicas Positivas
              </div>
              <div>
                <span>✓</span> Acompanhamento Contínuo
              </div>
              <div>
                <span>✓</span> Certificação de Conclusão
              </div>
            </div>
            <button className="btn-primary">Conheça Nossa Metodologia →</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;