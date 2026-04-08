const features = [
  'Tareas del día asignadas por rol',
  'Checklists de apertura y cierre',
  'Auditorías internas en tiempo real',
  'Registros sanitarios digitales',
  'Informes automáticos para gerencia',
];

export default function Mockup() {
  return (
    <section className="mockup">
      <div className="container mockup__inner">
        <div className="mockup__image">
          <img src="/images/app-mockup.png" alt="BonApp app mockup" />
        </div>
        <div className="mockup__text">
          <span className="badge">Todo en un solo lugar</span>
          <h2>
            Una app diseñada para la <em>industria gastronómica</em>
          </h2>
          <p>
            Desde la cocina hasta la gerencia, BonApp conecta a todo tu equipo con las
            herramientas que necesitan para operar con excelencia.
          </p>
          <ul className="feature-list">
            {features.map((feature) => (
              <li key={feature}>
                <span className="check">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <a href="#contacto" className="btn btn--primary">
            Solicitar demo gratuita
          </a>
        </div>
      </div>
    </section>
  );
}
