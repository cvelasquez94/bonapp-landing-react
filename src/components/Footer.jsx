export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <img
          src="/images/logo.svg"
          alt="BonApp"
          height="32"
          className="footer__logo"
        />
        <p className="footer__tagline">
          De la capacitación a la mejora: trazabilidad total en un solo sistema.
        </p>
        <p className="footer__copy">© 2025 BonApp. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
