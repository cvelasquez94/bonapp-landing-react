import { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Screens() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const trackRef = useRef(null);

  const translations = {
    es: {
      badge: "La plataforma",
      title: <>Experimenta una forma más <em>ágil</em> y eficiente de trabajar</>,
      desc: "Con tableros dinámicos, notificaciones inteligentes y asignación de prioridades. Tu equipo podrá concentrarse en lo que realmente importa.",
      alt1: 'BonApp en tablet y teléfono',
      alt2: 'Herramientas de trabajo en BonApp',
      alt3: 'Pantalla de bienvenida BonApp'
    },
    en: {
      badge: "The platform",
      title: <>Experience a more <em>agile</em> and efficient way of working</>,
      desc: "With dynamic dashboards, smart notifications and priority assignment. Your team can focus on what really matters.",
      alt1: 'BonApp on tablet and phone',
      alt2: 'Work tools in BonApp',
      alt3: 'BonApp welcome screen'
    },
    fr: {
      badge: "La plateforme",
      title: <>Découvrez une manière de travailler plus <em>agile</em> et plus efficace</>,
      desc: "Avec des tableaux de bord dynamiques, des notifications intelligentes et l'attribution des priorités. Votre équipe pourra se concentrer sur ce qui compte vraiment.",
      alt1: 'BonApp sur tablette et téléphone',
      alt2: 'Outils de travail dans BonApp',
      alt3: 'Écran de bienvenue BonApp'
    },
    pt: {
      badge: "A plataforma",
      title: <>Experimente uma forma mais <em>ágil</em> e eficiente de trabalhar</>,
      desc: "Com painéis dinâmicos, notificações inteligentes e atribuição de prioridades. Sua equipe poderá se concentrar no que realmente importa.",
      alt1: 'BonApp em tablet e telefone',
      alt2: 'Ferramentas de trabalho no BonApp',
      alt3: 'Tela de boas-vindas do BonApp'
    }
  };

  const current = t(translations);

  const screenCards = [
    { src: '/images/app-screens.png',  alt: current.alt1 },
    { src: '/images/app-tools.png',    alt: current.alt2 },
    { src: '/images/app-welcome.png',  alt: current.alt3 },
  ];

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
          <span className="badge badge--teal">{current.badge}</span>
          <h2>{current.title}</h2>
          <p>{current.desc}</p>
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
