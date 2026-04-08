const AppleIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.14-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.73M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
);

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
    <path d="M3.18 23.76c.3.17.65.24 1.04.21L16.29 12 12.5 8.21 3.18 23.76zM20.7 10.37l-2.55-1.47-4.02 4.02 4.02 4.02 2.57-1.48c.73-.42.73-1.66-.02-2.09zM4.22.03C3.83-.03 3.49.04 3.18.21L12.5 9.53l3.79-3.79L4.22.03zM3.18.21C2.47.63 2 1.39 2 2.28v19.44c0 .89.47 1.65 1.18 2.07L15.07 12 3.18.21z"/>
  </svg>
);

export default function Download() {
  return (
    <section className="download" id="descarga">
      <div className="download__bg" aria-hidden="true" />
      <div className="container download__inner">
        <div className="download__text">
          <span className="badge">Disponible ahora</span>
          <h2>
            Descarga la <em>app</em> y empieza hoy
          </h2>
          <p>
            Disponible para iOS y Android. Conecta a tu equipo, estandariza
            procesos y mide el cumplimiento en tiempo real — desde cualquier dispositivo.
          </p>
          <div className="download__buttons">
            <a
              href="https://apps.apple.com/ar/app/bonapp/id6474818296?l=en-GB"
              target="_blank"
              rel="noopener noreferrer"
              className="download__btn"
            >
              <AppleIcon />
              <span>
                <small>Disponible en</small>
                App Store
              </span>
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.kps.bonapp&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              className="download__btn"
            >
              <GoogleIcon />
              <span>
                <small>Consíguelo en</small>
                Google Play
              </span>
            </a>
          </div>
        </div>
        <div className="download__mockup">
          <img src="/images/app-welcome.png" alt="BonApp en tu dispositivo" />
        </div>
      </div>
    </section>
  );
}
