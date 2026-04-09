import { useLanguage } from '../context/LanguageContext';

export default function Mission() {
  const { t } = useLanguage();

  const translations = {
    es: {
      titleMission: "Nuestra Misión",
      introDesc: "La industria gastronómica enfrenta desafíos permanentes como personal poco capacitado y desmotivado, prácticas de gestión obsoletas, largas jornadas, bajos salarios y alta rotación, lo que repercute directamente en la experiencia del cliente. En BonApp creemos que, a través de tecnologías avanzadas para la capacitación, la gestión operativa y la optimización de procesos, es posible elevar la motivación y las habilidades del equipo, mejorando la eficiencia, la calidad del servicio y la rentabilidad del negocio.",
      contact: "Contacto ›",
      altMockup1: "BonApp en tu teléfono",
      card1Title: "Misión",
      card1Desc: "Transformamos la gestión de restaurantes con soluciones digitales que optimizan procesos, agilizan la comunicación y fortalecen las habilidades de quienes trabajan en la industria gastronómica, impulsando su crecimiento y el éxito del negocio.",
      card2Title: "Visión",
      card2Desc: "Ser la plataforma de gestión líder a nivel global, reconocida por elevar la calidad del servicio y mejorar la experiencia de empleados y clientes. Nuestro objetivo es convertirnos en el estándar de excelencia operativa, escalable a distintos rubros, impulsando la rentabilidad, la imagen y el posicionamiento de cada negocio que confía en nosotros.",
      altMockup2: "BonApp app",
      titleValues: "Nuestros Valores",
      valuesDesc: "En BonApp creemos en el desarrollo del potencial humano apoyado por la tecnología, no como un fin, sino como una herramienta para el crecimiento constante. Buscamos mejorar el bienestar personal y la eficiencia de las empresas, generando rentabilidad y promoviendo la movilidad social a través de la motivación, el esfuerzo y el desempeño."
    },
    en: {
      titleMission: "Our Mission",
      introDesc: "The restaurant industry faces permanent challenges such as untrained and unmotivated staff, outdated management practices, long hours, low wages, and high turnover, directly impacting the customer experience. At BonApp, we believe that through advanced technologies for training, operational management, and process optimization, it's possible to boost team motivation and skills, improving efficiency, service quality, and business profitability.",
      contact: "Contact ›",
      altMockup1: "BonApp on your phone",
      card1Title: "Mission",
      card1Desc: "We transform restaurant management with digital solutions that optimize processes, streamline communication, and strengthen the skills of those working in the food industry, driving their growth and business success.",
      card2Title: "Vision",
      card2Desc: "To be the leading global management platform, recognized for elevating service quality and improving the employee and customer experience. Our goal is to become the standard for operational excellence, scalable across different sectors, driving the profitability, image, and positioning of every business that trusts us.",
      altMockup2: "BonApp app",
      titleValues: "Our Values",
      valuesDesc: "At BonApp, we believe in the development of human potential supported by technology, not as an end, but as a tool for constant growth. We seek to improve personal well-being and business efficiency, generating profitability and promoting social mobility through motivation, effort, and performance."
    },
    fr: {
      titleMission: "Notre Mission",
      introDesc: "L'industrie de la restauration est confrontée à des défis permanents tels que du personnel peu formé et démotivé, des pratiques de gestion obsolètes, de longues heures, de bas salaires et une forte rotation, ce qui a un impact direct sur l'expérience client. Chez BonApp, nous pensons que grâce à des technologies avancées pour la formation, la gestion opérationnelle et l'optimisation des processus, il est possible d'accroître la motivation et les compétences de l'équipe, améliorant ainsi l'efficacité, la qualité du service et la rentabilité de l'entreprise.",
      contact: "Contact ›",
      altMockup1: "BonApp sur votre téléphone",
      card1Title: "Mission",
      card1Desc: "Nous transformons la gestion des restaurants avec des solutions numériques qui optimisent les processus, rationalisent la communication et renforcent les compétences de ceux qui travaillent dans l'industrie alimentaire, favorisant ainsi leur croissance et le succès de l'entreprise.",
      card2Title: "Vision",
      card2Desc: "Être la principale plateforme de gestion mondiale, reconnue pour l'amélioration de la qualité du service et de l'expérience des employés et des clients. Notre objectif est de devenir la norme en matière d'excellence opérationnelle, évolutive dans différents secteurs, en stimulant la rentabilité, l'image et le positionnement de chaque entreprise qui nous fait confiance.",
      altMockup2: "BonApp app",
      titleValues: "Nos Valeurs",
      valuesDesc: "Chez BonApp, nous croyons au développement du potentiel humain soutenu par la technologie, non pas comme une fin, mais comme un outil de croissance constante. Nous cherchons à améliorer le bien-être personnel et l'efficacité des entreprises, en générant de la rentabilité et en promouvant la mobilité sociale par la motivation, l'effort et la performance."
    },
    pt: {
      titleMission: "Nossa Missão",
      introDesc: "A indústria gastronômica enfrenta desafios permanentes, como funcionários não treinados e desmotivados, práticas de gestão obsoletas, longas horas, baixos salários e alta rotatividade, o que repercute diretamente na experiência do cliente. Na BonApp acreditamos que, através de tecnologias avançadas para capacitação, gestão operacional e otimização de processos, é possível elevar a motivação e as habilidades da equipe, melhorando a eficiência, a qualidade do serviço e a rentabilidade do negócio.",
      contact: "Contato ›",
      altMockup1: "BonApp no seu telefone",
      card1Title: "Missão",
      card1Desc: "Transformamos a gestão de restaurantes com soluções digitais que otimizam processos, agilizam a comunicação e fortalecem as habilidades de quem trabalha na indústria gastronômica, impulsionando seu crescimento e o sucesso do negócio.",
      card2Title: "Visão",
      card2Desc: "Ser a plataforma de gestão líder global, reconhecida por elevar a qualidade do serviço e melhorar a experiência de funcionários e clientes. Nosso objetivo é nos tornarmos o padrão de excelência operacional, escalável para diferentes setores, impulsionando a rentabilidade, a imagem e o posicionamento de cada negócio que confia em nós.",
      altMockup2: "App BonApp",
      titleValues: "Nossos Valores",
      valuesDesc: "Na BonApp acreditamos no desenvolvimento do potencial humano apoiado pela tecnologia, não como um fim, mas como uma ferramenta de crescimento constante. Buscamos melhorar o bem-estar pessoal e a eficiência dos negócios, gerando rentabilidade e promovendo a mobilidade social por meio de motivação, esforço e desempenho."
    }
  };

  const current = t(translations);

  return (
    <section id="mision" className="mission">

      {/* ── Bloque 1: intro con mockup ── */}
      <div className="mission__intro">
        <div className="container mission__intro-inner">
          <div className="mission__intro-text">
            <h2>{current.titleMission}</h2>
            <p>{current.introDesc}</p>
            <a href="#contacto" className="mission__link">{current.contact}</a>
          </div>
          <div className="mission__intro-image">
            <img src="/images/app-mockup.png" alt={current.altMockup1} />
          </div>
        </div>
      </div>

      {/* ── Bloque 2: tarjetas Misión / Visión ── */}
      <div className="mission__cards">
        <div className="container mission__cards-inner">
          <div className="mission__card mission__card--teal">
            <h3>{current.card1Title}</h3>
            <p>{current.card1Desc}</p>
          </div>
          <div className="mission__card mission__card--navy">
            <h3>{current.card2Title}</h3>
            <p>{current.card2Desc}</p>
          </div>
        </div>
      </div>

      {/* ── Bloque 3: Valores con mockup ── */}
      <div className="mission__values">
        <div className="container mission__values-inner">
          <div className="mission__values-image">
            <img src="/images/phone-hero.png" alt={current.altMockup2} />
          </div>
          <div className="mission__values-text">
            <h2>{current.titleValues}</h2>
            <p>{current.valuesDesc}</p>
          </div>
        </div>
      </div>

    </section>
  );
}
