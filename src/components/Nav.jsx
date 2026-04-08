import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  const navLinks = {
    es: {
      mission: "Misión",
      about: "Quienes Somos",
      download: "Descarga la App",
      contact: "Contacto",
      center: "BonApp Center",
      demo: "Solicita Demo"
    },
    en: {
      mission: "Mission",
      about: "About Us",
      download: "Download App",
      contact: "Contact",
      center: "BonApp Center",
      demo: "Request Demo"
    },
    fr: {
      mission: "Mission",
      about: "À propos de nous",
      download: "Télécharger l'App",
      contact: "Contact",
      center: "BonApp Center",
      demo: "Demander une démo"
    },
    pt: {
      mission: "Missão",
      about: "Quem Somos",
      download: "Baixar o App",
      contact: "Contato",
      center: "BonApp Center",
      demo: "Solicitar Demo"
    }

  };

  const currentLinks = t(navLinks);

  const getHashLink = (hash) => isHome ? hash : `/${hash}`;

  const handleHomeClick = () => {
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="nav">
      <div className="container nav__inner">
        <Link to="/" className="nav__logo" onClick={handleHomeClick}>
          <img src="/images/logo.svg" alt="BonApp" />
        </Link>

        <nav className={`nav__links${menuOpen ? ' open' : ''}`}>
          <a href={getHashLink("#como-funciona")} onClick={closeMenu}>{currentLinks.mission}</a>
          <a href={getHashLink("#equipo")} onClick={closeMenu}>{currentLinks.about}</a>
          <a href={getHashLink("#descarga")} onClick={closeMenu}>{currentLinks.download}</a>
          <a href={getHashLink("#contacto")} onClick={closeMenu}>{currentLinks.contact}</a>
          <a
            href="https://center.bonapp.tech/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--pill"
          >{currentLinks.center}</a>
          <a href={getHashLink("#contacto")} className="btn btn--pill" onClick={closeMenu}>{currentLinks.demo}</a>
          
          <div className="language-picker-wrap">
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="language-select"
              aria-label="Select Language"
            >
              <option value="es">ES</option>
              <option value="en">EN</option>
              <option value="fr">FR</option>
              <option value="pt">PT</option>
            </select>
          </div>
        </nav>

        <button
          className="nav__hamburger"
          aria-label="Menú"
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}


