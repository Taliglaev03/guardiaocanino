import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    { name: "Roberto Almeida", location: "São Paulo, SP", text: "Meu pastor alemão era reativo e inseguro. Após o treinamento, se tornou um guardião confiável. A tranquilidade não tem preço!", rating: 5, image: "https://randomuser.me/api/portraits/men/1.jpg" },
    { name: "Camila Ferreira", location: "Rio de Janeiro, RJ", text: "Em 2 meses, minha labradora parou de puxar a guia e se tornou muito mais calma. Equipe excepcional!", rating: 5, image: "https://randomuser.me/api/portraits/women/1.jpg" },
    { name: "Fernando Mendes", location: "Belo Horizonte, MG", text: "Profissionais sérios e comprometidos. Meu rottweiler agora obedece comandos mesmo na presença de estranhos.", rating: 5, image: "https://randomuser.me/api/portraits/men/2.jpg" }
  ];

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <span className="testimonials-tag">Depoimentos Reais</span>
        <h2 className="section-title">O que nossos clientes dizem</h2>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-header">
                <img src={t.image} alt={t.name} />
                <div>
                  <h4>{t.name}</h4>
                  <span>{t.location}</span>
                </div>
              </div>
              <div className="testimonial-rating">★★★★★</div>
              <p>"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;