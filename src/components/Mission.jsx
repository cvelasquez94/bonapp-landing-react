export default function Mission() {
  return (
    <section id="mision" className="mission">

      {/* ── Bloque 1: intro con mockup ── */}
      <div className="mission__intro">
        <div className="container mission__intro-inner">
          <div className="mission__intro-text">
            <h2>Nuestra Misión</h2>
            <p>
              La industria gastronómica enfrenta desafíos permanentes como personal poco
              capacitado y desmotivado, prácticas de gestión obsoletas, largas jornadas,
              bajos salarios y alta rotación, lo que repercute directamente en la
              experiencia del cliente. En BonApp creemos que, a través de tecnologías
              avanzadas para la capacitación, la gestión operativa y la optimización de
              procesos, es posible elevar la motivación y las habilidades del equipo,
              mejorando la eficiencia, la calidad del servicio y la rentabilidad del negocio.
            </p>
            <a href="#contacto" className="mission__link">Contacto &rsaquo;</a>
          </div>
          <div className="mission__intro-image">
            <img src="/images/app-mockup.png" alt="BonApp en tu teléfono" />
          </div>
        </div>
      </div>

      {/* ── Bloque 2: tarjetas Misión / Visión ── */}
      <div className="mission__cards">
        <div className="container mission__cards-inner">
          <div className="mission__card mission__card--teal">
            <h3>Misión</h3>
            <p>
              Transformamos la gestión de restaurantes con soluciones digitales que
              optimizan procesos, agilizan la comunicación y fortalecen las habilidades
              de quienes trabajan en la industria gastronómica, impulsando su crecimiento
              y el éxito del negocio.
            </p>
          </div>
          <div className="mission__card mission__card--navy">
            <h3>Visión</h3>
            <p>
              Ser la plataforma de gestión líder a nivel global, reconocida por elevar la
              calidad del servicio y mejorar la experiencia de empleados y clientes. Nuestro
              objetivo es convertirnos en el estándar de excelencia operativa, escalable a
              distintos rubros, impulsando la rentabilidad, la imagen y el posicionamiento
              de cada negocio que confía en nosotros.
            </p>
          </div>
        </div>
      </div>

      {/* ── Bloque 3: Valores con mockup ── */}
      <div className="mission__values">
        <div className="container mission__values-inner">
          <div className="mission__values-image">
            <img src="/images/phone-hero.png" alt="BonApp app" />
          </div>
          <div className="mission__values-text">
            <h2>Nuestros Valores</h2>
            <p>
              En BonApp creemos en el desarrollo del potencial humano apoyado por la
              tecnología, no como un fin, sino como una herramienta para el crecimiento
              constante. Buscamos mejorar el bienestar personal y la eficiencia de las
              empresas, generando rentabilidad y promoviendo la movilidad social a través
              de la motivación, el esfuerzo y el desempeño.
            </p>
          </div>
        </div>
      </div>

    </section>
  );
}
