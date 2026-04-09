import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Cycle() {
  const { t } = useLanguage();

  const cycleTranslations = {
    es: {
      steps: [
        { num: '01', title: 'Capacitar',  description: 'Gestión 100% digital, centralizada, actualizada y disponible en todo momento.' },
        { num: '02', title: 'Certificar', description: 'Evaluaciones digitales, datos visibles, entrega de certificación.' },
        { num: '03', title: 'Aplicar',    description: 'Checklist, notificaciones, asignación de tareas y registros operativos.' },
        { num: '04', title: 'Auditar',    description: 'Auditorías externas, con clientes, e internas.' },
        { num: '05', title: 'Mejorar',    description: 'Análisis de resultados, adaptación de recursos y recompensas a través del rewarding.' },
      ],
      badge: "El ciclo BonApp",
      title: <>El ciclo que <em>impulsa</em><br />tu <em>negocio</em></>,
      desc: "Un sistema integrado que acompaña a tu equipo en cada etapa: desde aprender hasta recompensar, con datos reales en cada paso.",
      cta: "Solicita una demo",
      alt: "El ciclo BonApp: Capacitar, Certificar, Aplicar, Auditar, Mejorar"
    },
    en: {
      steps: [
        { num: '01', title: 'Train', description: '100% digital, centralized, updated management available at all times.' },
        { num: '02', title: 'Certify', description: 'Digital evaluations, visible data, delivery of certification.' },
        { num: '03', title: 'Apply', description: 'Checklist, notifications, task assignment and operational logs.' },
        { num: '04', title: 'Audit', description: 'External audits, with clients, and internal.' },
        { num: '05', title: 'Improve', description: 'Result analysis, resource adaptation and rewards through rewarding.' }
      ],
      badge: "The BonApp Cycle",
      title: <>The cycle that <em>drives</em><br />your <em>business</em></>,
      desc: "An integrated system that accompanies your team at every stage: from learning to rewarding, with real data at every step.",
      cta: "Request a demo",
      alt: "The BonApp Cycle: Train, Certify, Apply, Audit, Improve"
    },
    fr: {
      steps: [
        { num: '01', title: 'Former', description: 'Gestion 100% numérique, centralisée, mise à jour et disponible à tout moment.' },
        { num: '02', title: 'Certifier', description: 'Évaluations numériques, données visibles, remise de certification.' },
        { num: '03', title: 'Appliquer', description: 'Liste de contrôle, notifications, affectation des tâches et dossiers opérationnels.' },
        { num: '04', title: 'Auditer', description: 'Audits externes, avec les clients, et internes.' },
        { num: '05', title: 'Améliorer', description: 'Analyse des résultats, adaptation des ressources et récompenses par le biais du "rewarding".' }
      ],
      badge: "Le cycle BonApp",
      title: <>Le cycle qui <em>booste</em><br />votre <em>activité</em></>,
      desc: "Un système intégré qui accompagne votre équipe à chaque étape : de l'apprentissage à la récompense, avec des données réelles à chaque étape.",
      cta: "Demandez une démo",
      alt: "Le cycle BonApp : Former, Certifier, Appliquer, Auditer, Améliorer"
    },
    pt: {
      steps: [
        { num: '01', title: 'Capacitar', description: 'Gestão 100% digital, centralizada, atualizada e disponível a todo momento.' },
        { num: '02', title: 'Certificar', description: 'Avaliações digitais, dados visíveis, entrega de certificação.' },
        { num: '03', title: 'Aplicar', description: 'Checklist, notificações, atribuição de tarefas e registros operacionais.' },
        { num: '04', title: 'Auditar', description: 'Auditorias externas, com clientes e internas.' },
        { num: '05', title: 'Melhorar', description: 'Análise de resultados, adaptação de recursos e recompensas através do rewarding.' }
      ],
      badge: "O ciclo BonApp",
      title: <>O ciclo que <em>impulsiona</em><br />o seu <em>negócio</em></>,
      desc: "Um sistema integrado que acompanha sua equipe em cada etapa: desde aprender até recompensar, com dados reais em cada passo.",
      cta: "Solicite uma demo",
      alt: "O ciclo BonApp: Capacitar, Certificar, Aplicar, Auditar, Melhorar"
    }
  };

  const current = t(cycleTranslations);

  return (
    <section className="cycle" id="como-funciona">
      <div className="cycle__hero">
        <div className="cycle__dots cycle__dots--l" aria-hidden="true" />
        <div className="cycle__dots cycle__dots--r" aria-hidden="true" />

        <div className="container cycle__hero-inner">
          <div className="cycle__hero-text">
            <span className="badge badge--teal">{current.badge}</span>
            <h2>{current.title}</h2>
            <p>{current.desc}</p>
            <a href="#contacto" className="btn btn--primary">{current.cta}</a>
          </div>

          <div className="cycle__diagram">
            <img
              src="/images/infoapp.png"
              alt={current.alt}
            />
          </div>
        </div>
      </div>

      <div className="cycle__steps-section">
        <div className="container">
          <div className="cycle__steps-card">
            <div className="cycle__steps">
              {current.steps.map((step, i) => (
                <div className="cycle__step" key={step.num}>
                  {i < current.steps.length - 1 && (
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

