import React from 'react';
import './Benefits.css';

const Benefits = () => {
  const benefits = [
    { icon: "🛡️", title: "Segurança 24/7", desc: "Proteção constante para sua família e patrimônio com um guardião confiável." },
    { icon: "🎯", title: "Controle Total", desc: "Comandos precisos e resposta imediata em qualquer situação." },
    { icon: "😌", title: "Tranquilidade", desc: "Menos estresse e ansiedade para você e seu cão." },
    { icon: "🚶", title: "Passeios Seguros", desc: "Caminhadas sem sustos, puxões ou comportamentos reativos." },
    { icon: "🤝", title: "Socialização", desc: "Convivência harmoniosa com pessoas, crianças e outros animais." },
    { icon: "⭐", title: "Disciplina", desc: "Comportamento exemplar dentro e fora de casa." }
  ];

  return (
    <section id="benefits" className="section benefits">
      <div className="container">
        <span className="benefits-tag">Vantagens Exclusivas</span>
        <h2 className="section-title">Por que ter um Cão Treinado?</h2>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div className="benefit-card" key={index}>
              <div className="benefit-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;