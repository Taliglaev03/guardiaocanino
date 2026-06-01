import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    { icon: "🎓", title: "Cães de Guarda", desc: "Treinamento especializado para proteção residencial e familiar com controle total." },
    { icon: "📋", title: "Obediência", desc: "Comandos essenciais e avançados para um cão equilibrado e disciplinado." },
    { icon: "🐕", title: "Passeio Profissional", desc: "Caminhadas estruturadas que trabalham socialização e disciplina." },
    { icon: "⚙️", title: "Comportamental", desc: "Correção de problemas como agressividade, medo e ansiedade." },
    { icon: "🏃", title: "Agilidade", desc: "Treinamento físico e mental para cães de alta energia." },
    { icon: "👶", title: "Convivência", desc: "Adaptação para lares com crianças, idosos e outros pets." }
  ];

  return (
    <section id="services" className="section services">
      <div className="container">
        <span className="services-tag">O Que Oferecemos</span>
        <h2 className="section-title">Serviços Especializados</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <button className="btn-service">Saiba Mais →</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;