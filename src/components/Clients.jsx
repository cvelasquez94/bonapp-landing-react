import { useLanguage } from '../context/LanguageContext';

const primaryClients = [
  // ... (keeping the list the same)
  { src: '/images/client-1.png',  alt: 'Castillo Forestal' },
  { src: '/images/client-2.png',  alt: 'Fabbrica' },
  { src: '/images/client-3.png',  alt: 'Uncle Fletch' },
  { src: '/images/client-4.png',  alt: 'Krossbar' },
  { src: '/images/client-5.png',  alt: 'Chicken Love You' },
  { src: '/images/client-6.png',  alt: 'Lulupok' },
  { src: '/images/client-7.png',  alt: 'Bocanariz' },
  { src: '/images/client-8.png',  alt: 'Che Pe Libre' },
  { src: '/images/client-9.png',  alt: 'Mar & Vino' },
  { src: '/images/client-10.png', alt: 'La Calma' },
  { src: '/images/client-11.png', alt: 'Cliente 11' },
  { src: '/images/client-12.png', alt: 'Cliente 12' },
  { src: '/images/client-13.png', alt: 'Cliente 13' },
  { src: '/images/client-14.png', alt: 'Cliente 14' },
  { src: '/images/client-15.png', alt: 'Cliente 15' },
  { src: '/images/client-16.png', alt: 'Cliente 16' },
  { src: '/images/client-17.png', alt: 'Cliente 17' },
  { src: '/images/client-18.png', alt: 'Cliente 18' },
  { src: '/images/client-19.png', alt: 'Cliente 19' },
  { src: '/images/client-20.png', alt: 'Cliente 20' },
  { src: '/images/client-21.png', alt: 'Cliente 21' },
  { src: '/images/client-22.png', alt: 'Cliente 22' },
  { src: '/images/client-23.png', alt: 'Cliente 23' },
  { src: '/images/client-25.png', alt: 'Cliente 25' },
  { src: '/images/client-27.png', alt: 'Cliente 27' },
];

const duplicateClients = [
  { src: '/images/client-1.png' },
  { src: '/images/client-2.png' },
  { src: '/images/client-3.png' },
  { src: '/images/client-4.png' },
  { src: '/images/client-5.png' },
  { src: '/images/client-6.png' },
  { src: '/images/client-7.png' },
  { src: '/images/client-8.png' },
  { src: '/images/client-9.png' },
  { src: '/images/client-10.png' },
  { src: '/images/client-11.png' },
  { src: '/images/client-12.png' },
];

export default function Clients() {
  const { t } = useLanguage();

  const translations = {
    es: { label: "Han confiado en nosotros:" },
    en: { label: "Trusted by:" },
    fr: { label: "Ils nous ont fait confiance :" },
    pt: { label: "Eles confiaram em nós:" }
  };

  return (
    <section className="clients">
      <div className="container">
        <p className="clients__label">{t(translations).label}</p>
      </div>
      <div className="clients__track-wrap">
        <div className="clients__track">
          {primaryClients.map((client) => (
            <img key={client.alt} src={client.src} alt={client.alt} />
          ))}
          {duplicateClients.map((client, index) => (
            <img key={`dup-${index}`} src={client.src} alt="" aria-hidden="true" />
          ))}
        </div>
      </div>
    </section>
  );
}

