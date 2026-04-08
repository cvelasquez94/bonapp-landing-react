import { useState } from 'react';

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#" className="nav__logo">
          <img src="/images/logo.svg" alt="BonApp" height="36" />
        </a>

        <nav className={`nav__links${menuOpen ? ' open' : ''}`}>
          <a href="#como-funciona" onClick={closeMenu}>Misión</a>
          <a href="#equipo" onClick={closeMenu}>Quienes Somos</a>
          <a href="#descarga" onClick={closeMenu}>Descarga la App</a>
          <a href="#contacto" onClick={closeMenu}>Contacto</a>
          <a
            href="https://center.bonapp.tech/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--pill"
          >BonApp Center</a>
          <a href="#contacto" className="btn btn--pill" onClick={closeMenu}>Solicita Demo</a>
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
