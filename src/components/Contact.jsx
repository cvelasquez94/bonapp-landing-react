import { useState } from 'react';

const CONTACT_EMAIL = 'contact@bonapp.tech';

/*
  ─── EMAIL SETUP ────────────────────────────────────────────────────────────
  Para enviar directamente al correo sin backend usamos Web3Forms (gratis).

  Pasos (1 min):
  1. Ir a https://web3forms.com
  2. Ingresar el correo: contact@bonapp.tech → clic en "Create your Access Key"
  3. Revisar la bandeja de contact@bonapp.tech y copiar el Access Key
  4. Pegar el Access Key en la constante WEB3FORMS_KEY de abajo
  ──────────────────────────────────────────────────────────────────────────── */
const WEB3FORMS_KEY = 'TU_ACCESS_KEY_AQUI'; // ← reemplazar

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', business: '', phone: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject:    `Demo BonApp — ${form.name}${form.business ? ` (${form.business})` : ''}`,
          from_name:  'Sitio BonApp',
          name:       form.name,
          email:      form.email,
          message:    `Nombre: ${form.name}\nCorreo: ${form.email}\nNegocio: ${form.business || '—'}\nTeléfono: ${form.phone || '—'}`,
          botcheck:   '',          // honeypot anti-spam
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('sent');
        setForm({ name: '', email: '', business: '', phone: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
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
            {/* honeypot anti-spam — must stay hidden */}
            <input type="checkbox" name="botcheck" style={{ display: 'none' }} />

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
