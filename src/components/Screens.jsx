const screenCards = [
  { src: '/images/app-screens.png',  alt: 'BonApp en tablet y teléfono' },
  { src: '/images/app-tools.png',    alt: 'Herramientas de trabajo en BonApp' },
  { src: '/images/app-welcome.png',  alt: 'Pantalla de bienvenida BonApp' },
];

export default function Screens() {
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
        <div className="screens__grid">
          {screenCards.map((card) => (
            <div className="screens__card" key={card.src}>
              <img src={card.src} alt={card.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
