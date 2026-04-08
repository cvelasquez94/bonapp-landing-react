const before = [
  'Falta de control normativo',
  'Gestión manual ineficiente',
  'Sin métricas del equipo',
  'Desorganización operativa',
];

const after = [
  'Más cumplimiento normativo',
  'Ahorro de tiempo operativo',
  '+30% en calidad operacional',
  'Métricas reales',
];

export default function Results() {
  return (
    <section className="results" id="resultados">
      <div className="container">
        <div className="section-header">
          <h2>Resultados <em>reales</em> con BonApp</h2>
        </div>
        <div className="results__comparison">
          <div className="results__col results__col--before">
            <h3>Antes de BonApp</h3>
            <ul>
              {before.map((item) => (
                <li key={item}>
                  <span className="results__icon results__icon--x">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="results__divider" aria-hidden="true" />
          <div className="results__col results__col--after">
            <h3>Después de BonApp</h3>
            <ul>
              {after.map((item) => (
                <li key={item}>
                  <span className="results__icon results__icon--check">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
