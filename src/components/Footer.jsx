import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { language, t } = useLanguage();

  const footerText = {
    es: {
      tagline: "De la capacitación a la mejora: trazabilidad total en un solo sistema.",
      copy: `© ${new Date().getFullYear()} BonApp. Todos los derechos reservados.`,
      policy: "Política de Privacidad y Términos de Uso"
    },
    en: {
      tagline: "From training to improvement: total traceability in a single system.",
      copy: `© ${new Date().getFullYear()} BonApp. All rights reserved.`,
      policy: "Privacy Policy and Terms of Use"
    },
    fr: {
      tagline: "De la formation à l'amélioration: traçabilité totale dans un seul système.",
      copy: `© ${new Date().getFullYear()} BonApp. Tous droits réservés.`,
      policy: "Politique de confidentialité et conditions d'utilisation"
    },
    pt: {
      tagline: "Do treinamento à melhoria: rastreabilidade total em um único sistema.",
      copy: `© ${new Date().getFullYear()} BonApp. Todos os direitos reservados.`,
      policy: "Política de Privacidade e Termos de Uso"
    }
  };


  const current = t(footerText);

  return (
    <footer className="footer" style={{ padding: '60px 0 40px' }}>
      <div className="container footer__inner" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <img
          src="/images/logo.svg"
          alt="BonApp"
          className="footer__logo"
        />
        <p className="footer__tagline">
          {current.tagline}
        </p>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <p className="footer__copy">{current.copy}</p>
          <Link to="/policy" style={{ color: 'var(--teal)', fontWeight: '600' }}>
            {current.policy}
          </Link>
        </div>
      </div>
    </footer>
  );
}

