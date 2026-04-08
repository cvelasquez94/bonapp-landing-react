const steps = [
  { num: '01', title: 'Capacitar',  description: 'Gestión 100% digital, centralizada, actualizada y disponible en todo momento.' },
  { num: '02', title: 'Certificar', description: 'Evaluaciones digitales, datos visibles, entrega de certificación.' },
  { num: '03', title: 'Aplicar',    description: 'Checklist, notificaciones, asignación de tareas y registros operativos.' },
  { num: '04', title: 'Auditar',    description: 'Auditorías externas, con clientes, e internas.' },
  { num: '05', title: 'Mejorar',    description: 'Análisis de resultados, adaptación de recursos y recompensas a través del rewarding.' },
];

export default function Cycle() {
  return (
    <section className="cycle" id="como-funciona">

      {/* ─── Hero-like dark banner: title + diagram ─── */}
      <div className="cycle__hero">
        {/* Background decorative dots */}
        <div className="cycle__dots cycle__dots--l" aria-hidden="true" />
        <div className="cycle__dots cycle__dots--r" aria-hidden="true" />

        <div className="container cycle__hero-inner">
          <div className="cycle__hero-text">
            <span className="badge badge--teal">El ciclo BonApp</span>
            <h2>
              El ciclo que <em>impulsa</em><br />tu <em>negocio</em>
            </h2>
            <p>
              Un sistema integrado que acompaña a tu equipo en cada etapa:
              desde aprender hasta recompensar, con datos reales en cada paso.
            </p>
            <a href="#contacto" className="btn btn--primary">Solicita una demo</a>
          </div>

          {/* infoapp.png = complete diagram (phone + circle + cards) */}
          <div className="cycle__diagram">
            <img
              src="/images/infoapp.png"
              alt="El ciclo BonApp: Capacitar, Certificar, Aplicar, Auditar, Mejorar"
            />
          </div>
        </div>
      </div>

      {/* ─── Numbered steps ─── */}
      <div className="cycle__steps-section">
        <div className="container">
          <div className="cycle__steps-card">
            <div className="cycle__steps">
              {steps.map((step, i) => (
                <div className="cycle__step" key={step.num}>
                  {i < steps.length - 1 && (
                    <div className="cycle__step-connector" aria-hidden="true" />
                  )}
                  <div className="cycle__step-num">{step.num}</div>
                  <h3 className="cycle__step-title">{step.title}</h3>
                  <p className="cycle__step-desc">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
