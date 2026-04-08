import { useLanguage } from '../context/LanguageContext';

export default function Results() {
  const { t } = useLanguage();

  const translations = {
    es: {
      title: <>Resultados <em>reales</em> con BonApp</>,
      before: "Antes de BonApp",
      after: "Después de BonApp",
      beforeList: [
        'Falta de control normativo',
        'Gestión manual ineficiente',
        'Sin métricas del equipo',
        'Desorganización operativa',
      ],
      afterList: [
        'Más cumplimiento normativo',
        'Ahorro de tiempo operativo',
        '+30% en calidad operacional',
        'Métricas reales',
      ]
    },
    en: {
      title: <><em>Real</em> results with BonApp</>,
      before: "Before BonApp",
      after: "After BonApp",
      beforeList: [
        'Lack of regulatory control',
        'Inefficient manual management',
        'No team metrics',
        'Operational disorganization',
      ],
      afterList: [
        'Higher regulatory compliance',
        'Saves operational time',
        '+30% in operational quality',
        'Real-time metrics',
      ]
    },
    fr: {
      title: <>Résultats <em>réels</em> avec BonApp</>,
      before: "Avant BonApp",
      after: "Après BonApp",
      beforeList: [
        'Manque de contrôle réglementaire',
        'Gestion manuelle inefficace',
        'Pas de mesures d\'équipe',
        'Désorganisation opérationnelle',
      ],
      afterList: [
        'Meilleure conformité réglementaire',
        'Gain de temps opérationnel',
        '+30% de qualité opérationnelle',
        'Mesures réelles',
      ]
    },
    pt: {
      title: <>Resultados <em>reais</em> com BonApp</>,
      before: "Antes do BonApp",
      after: "Depois do BonApp",
      beforeList: [
        'Falta de controle regulatório',
        'Gestão manual ineficiente',
        'Sem métricas da equipe',
        'Desorganização operacional',
      ],
      afterList: [
        'Maior conformidade regulatória',
        'Economia de tempo operacional',
        '+30% em qualidade operacional',
        'Métricas reais',
      ]
    }
  };

  const current = t(translations);

  return (
    <section className="results" id="resultados">
      <div className="container">
        <div className="section-header">
          <h2>{current.title}</h2>
        </div>
        <div className="results__comparison">
          <div className="results__col results__col--before">
            <h3>{current.before}</h3>
            <ul>
              {current.beforeList.map((item) => (
                <li key={item}>
                  <span className="results__icon results__icon--x">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="results__divider" aria-hidden="true" />
          <div className="results__col results__col--after">
            <h3>{current.after}</h3>
            <ul>
              {current.afterList.map((item) => (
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

