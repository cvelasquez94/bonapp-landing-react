import { useState, useRef } from 'react';

const screenCards = [
  { src: '/images/app-screens.png',  alt: 'BonApp en tablet y teléfono' },
  { src: '/images/app-tools.png',    alt: 'Herramientas de trabajo en BonApp' },
  { src: '/images/app-welcome.png',  alt: 'Pantalla de bienvenida BonApp' },
];

export default function Screens() {
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActive(idx);
  };

  const goTo = (i) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
    setActive(i);
  };

  return (
    <section className="screens">
      <div className="container">
        <div className="section-header">
          <span className="badge badge--teal">La plataforma</span>
          <h2>
            Experimenta una forma más <em>ágil</em> y eficiente de trabajar
          </h2>
          <p>
            Con tableros dinámicos, notificaciones inteligentes y asignación de
            prioridades. Tu equipo podrá concentrarse en lo que realmente importa.
          </p>
        </div>

        {/* Desktop: 3-column grid */}
        <div className="screens__grid screens__grid--desktop">
          {screenCards.map((card) => (
            <div className="screens__card" key={card.src}>
              <img src={card.src} alt={card.alt} />
            </div>
          ))}
        </div>

        {/* Mobile: swipeable carousel */}
        <div className="screens__carousel-wrap">
          <div
            className="screens__carousel"
            ref={trackRef}
            onScroll={handleScroll}
          >
            {screenCards.map((card) => (
              <div className="screens__carousel-slide" key={card.src}>
                <img src={card.src} alt={card.alt} />
              </div>
            ))}
          </div>
          <div className="screens__dots" aria-hidden="true">
            {screenCards.map((_, i) => (
              <button
                key={i}
                className={`screens__dot${active === i ? ' active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
