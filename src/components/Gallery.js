import React from 'react';
import './Gallery.css';

const Gallery = () => {
  const images = [
    { id: 1, title: "Comando de Proteção", category: "Guarda", img: "https://images.pexels.com/photos/133394/pexels-photo-133394.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 2, title: "Passeio Controlado", category: "Passeio", img: "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 3, title: "Obediência Avançada", category: "Treinamento", img: "https://images.pexels.com/photos/4519660/pexels-photo-4519660.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 4, title: "Socialização", category: "Comportamento", img: "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 5, title: "Patrulhamento", category: "Guarda", img: "https://images.pexels.com/photos/320014/pexels-photo-320014.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 6, title: "Foco e Disciplina", category: "Treinamento", img: "https://images.pexels.com/photos/162978/dog-rottweiler-rottweiler-portrait-dog-breed-162978.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 7, title: "Proteção Familiar", category: "Guarda", img: "https://images.pexels.com/photos/3764640/pexels-photo-3764640.jpeg?auto=compress&cs=tinysrgb&w=400" },
    { id: 8, title: "Passeio Urbano", category: "Passeio", img: "https://images.pexels.com/photos/725073/pexels-photo-725073.jpeg?auto=compress&cs=tinysrgb&w=400" }
  ];

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <span className="gallery-tag">Nossos Resultados</span>
        <h2 className="section-title">Galeria de Treinamentos</h2>
        <div className="gallery-grid">
          {images.map((img) => (
            <div className="gallery-item" key={img.id}>
              <img src={img.img} alt={img.title} loading="lazy" />
              <div className="gallery-overlay">
                <span className="gallery-category">{img.category}</span>
                <h4>{img.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;