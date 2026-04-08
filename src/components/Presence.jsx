import { useLanguage } from '../context/LanguageContext';

export default function Presence() {
  const { t } = useLanguage();

  const translations = {
    es: { title: "¿Dónde estamos?", alt: "Mapa de presencia global: Chile, Argentina y Francia" },
    en: { title: "Where are we?", alt: "Global presence map: Chile, Argentina and France" },
    fr: { title: "Où sommes-nous ?", alt: "Carte de présence mondiale: Chili, Argentine et France" },
    pt: { title: "Onde estamos?", alt: "Mapa de presença global: Chile, Argentina e França" }
  };

  const current = t(translations);

  return (
    <section className="presence">
      <div className="presence__stripe" aria-hidden="true" />

      <div className="container presence__body">
        <h2 className="presence__title">{current.title}</h2>

        <div className="presence__map-wrap">
          <div className="presence__dots presence__dots--left"  aria-hidden="true" />
          <div className="presence__dots presence__dots--right" aria-hidden="true" />

          <div className="presence__map-img-wrap">
            <img
              src="/images/mapa.jpg"
              alt={current.alt}
              className="presence__map-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

