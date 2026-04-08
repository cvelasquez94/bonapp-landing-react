import { useState } from 'react';

const CONTACT_EMAIL = 'contact@bonapp.tech';

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', business: '', phone: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    /* ── Option A: Formspree (recommended for production)
       1. Go to https://formspree.io → create free account → new form
       2. Replace YOUR_FORM_ID below with the id they give you
       3. Uncomment this block and remove Option B

    try {
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name:     form.name,
          email:    form.email,
          business: form.business,
          phone:    form.phone,
          _replyto: form.email,
          _subject: `Demo BonApp — ${form.name} (${form.business || 'sin negocio'})`,
        }),
      });
      if (res.ok) { setStatus('sent'); setForm({ name:'', email:'', business:'', phone:'' }); }
      else        { setStatus('error'); }
    } catch { setStatus('error'); }
    */

    /* ── Option B: mailto fallback (works without backend) ── */
    const subject = encodeURIComponent(
      `Demo BonApp — ${form.name}${form.business ? ` (${form.business})` : ''}`
    );
    const body = encodeURIComponent(
      `Nombre: ${form.name}\nCorreo: ${form.email}\nNegocio: ${form.business || '—'}\nTeléfono: ${form.phone || '—'}\n\nSolicita una demo de BonApp.`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus('sent');
    /* ── end Option B ── */
  };

  return (
    <section className="cta" id="contacto">
      <div className="container cta__inner">
        <h2>¿Listo para transformar la<br />operación de tu negocio?</h2>
        <p>
          Agenda una demo y descubre cómo BonApp puede ayudarte a mejorar la
          capacitación, el cumplimiento y la calidad de tu equipo.
        </p>

        {status === 'sent' ? (
          <div className="cta__success">
            <span className="cta__success-icon">✓</span>
            <p>¡Mensaje enviado! Nos pondremos en contacto pronto.</p>
            <button
              className="btn btn--primary"
              onClick={() => setStatus('idle')}
            >
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <form className="cta__form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Tu nombre *"
              required
              value={form.name}
              onChange={handleChange}
              disabled={status === 'sending'}
            />
            <input
              type="email"
              name="email"
              placeholder="Tu correo *"
              required
              value={form.email}
              onChange={handleChange}
              disabled={status === 'sending'}
            />
            <input
              type="text"
              name="business"
              placeholder="Nombre del negocio"
              value={form.business}
              onChange={handleChange}
              disabled={status === 'sending'}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Teléfono (opcional)"
              value={form.phone}
              onChange={handleChange}
              disabled={status === 'sending'}
            />
            <button
              type="submit"
              className="btn btn--primary"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Enviando...' : 'Solicitar demo'}
            </button>

            {status === 'error' && (
              <p className="cta__error">
                Hubo un error. Escríbenos directamente a{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            )}
          </form>
        )}

        <p className="cta__direct">
          O escríbenos directo a{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>
    </section>
  );
}
