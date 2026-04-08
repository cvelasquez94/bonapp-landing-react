export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__blob" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__text">
          <h1>
            Organiza, <em>capacita</em> y<br />
            estandariza tus<br />
            <em>operaciones</em>
          </h1>
          <p>
            BonApp integra tareas, checklists, registros sanitarios, auditorías,
            comunicación y formación en una sola <strong>aplicación</strong>.
          </p>
          <div className="hero__cta">
            <a href="#contacto" className="btn btn--primary">Prueba Gratis!</a>
          </div>
        </div>
        <div className="hero__image">
          <img src="/images/app-welcome.png" alt="BonApp en tu teléfono" />
        </div>
      </div>
    </section>
  );
}
