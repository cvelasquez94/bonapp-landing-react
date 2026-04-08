import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const CONTACT_EMAIL = 'contact@bonapp.tech';

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm]     = useState({ name: '', email: '', business: '', phone: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const translations = {
    es: {
      title: <>¿Listo para transformar la<br />operación de tu negocio?</>,
      desc: "Agenda una demo y descubre cómo BonApp puede ayudarte a mejorar la capacitación, el cumplimiento y la calidad de tu equipo.",
      placeholderName: "Tu nombre *",
      placeholderEmail: "Tu correo *",
      placeholderBusiness: "Nombre del negocio",
      placeholderPhone: "Teléfono (opcional)",
      submit: "Solicitar demo",
      sending: "Enviando...",
      success: "¡Mensaje enviado! Nos pondremos en contacto pronto.",
      another: "Enviar otro mensaje",
      direct: "O escríbenos directo a",
      error: "Hubo un error. Escríbenos directamente a"
    },
    en: {
      title: <>Ready to transform your<br />business operations?</>,
      desc: "Schedule a demo and discover how BonApp can help you improve training, compliance, and your team's quality.",
      placeholderName: "Your name *",
      placeholderEmail: "Your email *",
      placeholderBusiness: "Business name",
      placeholderPhone: "Phone (optional)",
      submit: "Request demo",
      sending: "Sending...",
      success: "Message sent! We'll be in touch soon.",
      another: "Send another message",
      direct: "Or write to us directly at",
      error: "There was an error. Write to us directly at"
    },
    fr: {
      title: <>Prêt à transformer<br />les opérations de votre entreprise ?</>,
      desc: "Planifiez une démo et découvrez comment BonApp peut vous aider à améliorer la formation, la conformité et la qualité de votre équipe.",
      placeholderName: "Votre nom *",
      placeholderEmail: "Votre e-mail *",
      placeholderBusiness: "Nom de l'entreprise",
      placeholderPhone: "Téléphone (facultatif)",
      submit: "Demander une démo",
      sending: "Envoi en cours...",
      success: "Message envoyé ! Nous vous contacterons bientôt.",
      another: "Envoyer un autre message",
      direct: "Ou écrivez-nous directement à",
      error: "Il y a eu une erreur. Écrivez-nous directement à"
    },
    pt: {
      title: <>Pronto para transformar as<br />operações do seu negócio?</>,
      desc: "Agende uma demo e descubra como o BonApp pode ajudá-lo a melhorar o treinamento, o cumprimento e a qualidade da sua equipe.",
      placeholderName: "Seu nome *",
      placeholderEmail: "Seu e-mail *",
      placeholderBusiness: "Nome do negócio",
      placeholderPhone: "Telefone (opcional)",
      submit: "Solicitar demo",
      sending: "Enviando...",
      success: "Mensagem enviada! Entraremos em contato em breve.",
      another: "Enviar outra mensagem",
      direct: "Ou escreva diretamente para",
      error: "Houve um erro. Escreva diretamente para"
    }
  };

  const current = t(translations);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const subject = encodeURIComponent(
      `Demo BonApp — ${form.name}${form.business ? ` (${form.business})` : ''}`
    );
    const bodyText = `${current.placeholderName.replace(' *', '')}: ${form.name}\n${current.placeholderEmail.replace(' *', '')}: ${form.email}\n${current.placeholderBusiness}: ${form.business || '—'}\n${current.placeholderPhone}: ${form.phone || '—'}\n\n${current.submit}.`;
    
    const body = encodeURIComponent(bodyText);
    
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus('sent');
  };

  return (
    <section className="cta" id="contacto">
      <div className="container cta__inner">
        <h2>{current.title}</h2>
        <p>{current.desc}</p>

        {status === 'sent' ? (
          <div className="cta__success">
            <span className="cta__success-icon">✓</span>
            <p>{current.success}</p>
            <button
              className="btn btn--primary"
              onClick={() => setStatus('idle')}
            >
              {current.another}
            </button>
          </div>
        ) : (
          <form className="cta__form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder={current.placeholderName}
              required
              value={form.name}
              onChange={handleChange}
              disabled={status === 'sending'}
            />
            <input
              type="email"
              name="email"
              placeholder={current.placeholderEmail}
              required
              value={form.email}
              onChange={handleChange}
              disabled={status === 'sending'}
            />
            <input
              type="text"
              name="business"
              placeholder={current.placeholderBusiness}
              value={form.business}
              onChange={handleChange}
              disabled={status === 'sending'}
            />
            <input
              type="tel"
              name="phone"
              placeholder={current.placeholderPhone}
              value={form.phone}
              onChange={handleChange}
              disabled={status === 'sending'}
            />
            <button
              type="submit"
              className="btn btn--primary"
              disabled={status === 'sending'}
            >
              {status === 'sending' ? current.sending : current.submit}
            </button>

            {status === 'error' && (
              <p className="cta__error">
                {current.error}{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
            )}
          </form>
        )}

        <p className="cta__direct">
          {current.direct}{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>
    </section>
  );
}

