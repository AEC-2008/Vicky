import './App.css'
import React from 'react';

function App() {
  // Collage de 6 fotos locales
  const imagenes = [
    '/src/fotos/20250627_132928.jpg',
    '/src/fotos/20250627_132810.jpg',
    '/src/fotos/20250614_163707.jpg',
    '/src/fotos/20250524_163311.jpg',
    '/src/fotos/20250214_173201.jpg',
    '/src/fotos/1df7f6af383147ecbdada098e5bf3c7e.jpg',
  ];
  const mensajes = [
    'Mi princesa',
    'Mi pecosita',
    'Mi bebé',
    'Mi niña',
    'Mi mujer',
    'Mi compañera',
  ];

  // Animación de entrada
  React.useEffect(() => {
    document.querySelector('.collage-container')?.classList.add('fade-in');
  }, []);

  return (
    <div className="collage-container minimalista fade-in">
      <h1 className="titulo minimal">8 meses contigo <span className="corazon">💖</span></h1>
      <div className="collage-grid grid-9">
        {imagenes.map((img, i) => (
          <div key={i} className="collage-item minimal">
            <img src={img} alt={`Foto ${i+1}`} className="collage-img minimal" />
            <p className="collage-msg minimal">{mensajes[i]}</p>
          </div>
        ))}
      </div>
      <div className="dedicatoria minimal">
        <h2>Te amo <span className="corazon">❤️</span></h2>
        <p>Nunca me voy a dejar de decir que eres lo mejor que me ha pasado. Siempre estás para mí cuando lo necesito y gracias por eso. Estos ocho meses han sido muy bonitos gracias a que los estoy viviendo contigo. Te amo mucho, mi pecosita.</p>
        <p>Me encanta compartir cada día contigo, desde los momentos más simples hasta los más especiales. No importa lo que pase, sé que siempre puedo contar contigo y eso significa el mundo para mí. Gracias por tu paciencia, por tus risas, por tu cariño y por hacerme sentir tan amado. Ojalá que vengan muchos meses y años más juntos, porque no hay nadie con quien prefiera estar que contigo.</p>
        <div className="anim-heart">
          <span>💗</span>
        </div>
      </div>
      {/* Quitar el pie de página */}
    </div>
  );
}

export default App
