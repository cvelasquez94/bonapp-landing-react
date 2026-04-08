import { useLanguage } from '../context/LanguageContext';

export default function Mockup() {
  const { t } = useLanguage();

  const translations = {
    es: {
      badge: "Todo en un solo lugar",
      title: <>Una app diseñada para la <em>industria gastronómica</em></>,
      desc: "Desde la cocina hasta la gerencia, BonApp conecta a todo tu equipo con las herramientas que necesitan para operar con excelencia.",
      features: [
        'Tareas del día asignadas por rol',
        'Checklists de apertura y cierre',
        'Auditorías internas en tiempo real',
        'Registros sanitarios digitales',
        'Informes automáticos para gerencia',
      ],
      cta: "Solicitar demo gratuita"
    },
    en: {
      badge: "All in one place",
      title: <>An app designed for the <em>gastronomic industry</em></>,
      desc: "From the kitchen to management, BonApp connects your entire team with the tools they need to operate with excellence.",
      features: [
        'Daily tasks assigned by role',
        'Opening and closing checklists',
        'Real-time internal audits',
        'Digital health logs',
        'Automatic reports for management',
      ],
      cta: "Request a free demo"
    },
    fr: {
      badge: "Tout en un seul endroit",
      title: <>Une application conçue pour l'<em>industrie gastronomique</em></>,
      desc: "De la cuisine à la direction, BonApp connecte toute votre équipe aux outils dont elle a besoin pour fonctionner avec excellence.",
      features: [
        'Tâches quotidiennes assignées par rôle',
        'Listes de contrôle d\'ouverture et de fermeture',
        'Audits internes en temps réel',
        'Dossiers sanitaires numériques',
        'Rapports automatiques pour la direction',
      ],
      cta: "Demander une démo gratuite"
    },
    pt: {
      badge: "Tudo em um só lugar",
      title: <>Um app projetado para a <em>indústria gastronômica</em></>,
      desc: "Da cozinha à gerência, o BonApp conecta toda a sua equipe com as ferramentas necessárias para operar com excelência.",
      features: [
        'Tarefas diárias atribuídas por função',
        'Checklists de abertura e fechamento',
        'Auditorias internas em tempo real',
        'Registros sanitários digitais',
        'Informatórios automáticos para a gerência',
      ],
      cta: "Solicitar demo gratuita"
    }
  };

  const current = t(translations);

  return (
    <section className="mockup">
      <div className="container mockup__inner">
        <div className="mockup__image">
          <img src="/images/app-mockup.png" alt="BonApp" />
        </div>
        <div className="mockup__text">
          <span className="badge">{current.badge}</span>
          <h2>{current.title}</h2>
          <p>{current.desc}</p>
          <ul className="feature-list">
            {current.features.map((feature) => (
              <li key={feature}>
                <span className="check">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <a href="#contacto" className="btn btn--primary">
            {current.cta}
          </a>
        </div>
      </div>
    </section>
  );
}

