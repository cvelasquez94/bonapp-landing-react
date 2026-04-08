import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  const heroContent = {
    es: {
      title: <>Organiza, <em>capacita</em> y<br />estandariza tus<br /><em>operaciones</em></>,
      desc: <>BonApp integra tareas, checklists, registros sanitarios, auditorías, comunicación y formación en una sola <strong>aplicación</strong>.</>,
      cta: "Prueba Gratis!"
    },
    en: {
      title: <>Organize, <em>train</em> and<br />standardize your<br /><em>operations</em></>,
      desc: <>BonApp integrates tasks, checklists, health logs, audits, communication and training into a single <strong>application</strong>.</>,
      cta: "Try for Free!"
    },
    fr: {
      title: <>Organisez, <em>formez</em> et<br />standardisez vos<br /><em>opérations</em></>,
      desc: <>BonApp intègre les tâches, les listes de contrôle, les registres sanitaires, les audits, la communication et la formation dans une seule <strong>application</strong>.</>,
      cta: "Essai gratuit!"
    },
    pt: {
      title: <>Organize, <em>treine</em> e<br />padronize suas<br /><em>operações</em></>,
      desc: <>BonApp integra tarefas, checklists, registros sanitários, auditorias, comunicação e treinamento em um único <strong>aplicativo</strong>.</>,
      cta: "Teste Grátis!"
    }

  };

  const current = t(heroContent);

  return (
    <section className="hero">
      <div className="hero__blob" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__text">
          <h1>{current.title}</h1>
          <p>{current.desc}</p>
          <div className="hero__cta">
            <a href="#contacto" className="btn btn--primary">{current.cta}</a>
          </div>
        </div>
        <div className="hero__image">
          <img src="/images/app-welcome.png" alt="BonApp" />
        </div>
      </div>
    </section>
  );
}

