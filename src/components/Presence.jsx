const pins = [
  { name: 'Francia',   style: { top: '35%',  left: '53%' } },
  { name: 'Chile',     style: { top: '72%',  left: '28%' } },
  { name: 'Argentina', style: { top: '74%',  left: '31%' } },
];

export default function Presence() {
  return (
    <section className="presence">
      {/* Top navy strip */}
      <div className="presence__stripe" aria-hidden="true" />

      <div className="container presence__body">
        <h2 className="presence__title">¿Donde estamos?</h2>

        <div className="presence__map-wrap">
          {/* Teal dot decorations */}
          <div className="presence__dots presence__dots--left"  aria-hidden="true" />
          <div className="presence__dots presence__dots--right" aria-hidden="true" />

          {/* World map */}
          <div className="presence__map-img-wrap">
            <img
              src="/images/mapa.jpg"
              alt="Mapa de presencia global: Chile, Argentina y Francia"
              className="presence__map-img"
            />

            {/* Pin markers */}
            {pins.map((pin) => (
              <div key={pin.name} className="presence__pin" style={pin.style}>
                <span className="presence__pin-label">{pin.name}</span>
                <span className="presence__pin-icon">📍</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
