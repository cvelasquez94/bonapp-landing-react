import { useLanguage } from '../context/LanguageContext';

export default function Team() {
  const { t } = useLanguage();

  const translations = {
    es: {
      title: "Fundadores",
      members: [
        {
          src: '/images/team-nicolas.png',
          name: 'Nicolás Samson',
          role: 'Founder and CEO',
          bio: 'Líder visionario y socio en el Grupo Gastronómico Melting Cook, destaca por su vasta experiencia en la gestión y operación de restaurantes y hoteles. Desde junio de 2015, ha sido clave en la expansión y éxito de ocho locales y cuatro marcas, gestionando un equipo de 200 personas. Previamente, ocupó el cargo de Director y Gerente de Operaciones en el Grupo Le Duff en Francia. Su pasión por el deporte y un MBA en Administración de Empresas y Negocios, contribuyen a su reconocimiento como un innovador líder en la industria gastronómica.',
        },
        {
          src: '/images/team-fernando.png',
          name: 'Fernando Laurito',
          role: 'Cofounder',
          bio: 'Fernando es un apasionado de la tecnología, la innovación y el mundo del emprendimiento. A lo largo de sus más de 15 años de experiencia se ha desarrollado en empresas globales en diferentes roles de tecnología y transformación de negocio. En el año 2019 fundó una empresa tecnológica dedicada a la transformación digital, y una start-up de bienestar para personas.',
        },
        {
          src: '/images/team-carolina.png',
          name: 'Carolina Iribarne',
          role: 'Cofounder',
          bio: 'Carolina combina una fusión única de experiencia en gastronomía y en moda. En Chile, como empresaria y socia desde hace 9 años, ha impulsado el crecimiento de diversos restaurantes. Previamente, Carolina adquirió 8 años de experiencia en retail y prêt-à-porter en Francia trabajando con prestigiosos grupos, especializándose en compras internacionales y gestión de productos. Posee un Master en Management y Marketing Internacional de la Universidad de Rennes 2 en Francia.',
        },
      ]
    },
    en: {
      title: "Founders",
      members: [
        {
          src: '/images/team-nicolas.png',
          name: 'Nicolás Samson',
          role: 'Founder and CEO',
          bio: 'Visionary leader and partner in the Melting Cook Gastronomic Group, known for his vast experience in restaurant and hotel management and operation. Since June 2015, he has been key to the expansion and success of eight locations and four brands, managing a team of 200 people. Previously, he held the position of Director and Operations Manager at the Le Duff Group in France. His passion for sports and an MBA in Business Administration contribute to his recognition as an innovative leader in the gastronomic industry.',
        },
        {
          src: '/images/team-fernando.png',
          name: 'Fernando Laurito',
          role: 'Cofounder',
          bio: 'Fernando is passionate about technology, innovation, and the world of entrepreneurship. Throughout his more than 15 years of experience, he has developed in global companies in different roles of technology and business transformation. In 2019, he founded a technology company dedicated to digital transformation and a wellness start-up for people.',
        },
        {
          src: '/images/team-carolina.png',
          name: 'Carolina Iribarne',
          role: 'Cofounder',
          bio: 'Carolina combines a unique fusion of experience in gastronomy and fashion. In Chile, as an entrepreneur and partner for 9 years, she has driven the growth of various restaurants. Previously, Carolina acquired 8 years of experience in retail and prêt-à-porter in France working with prestigious groups, specializing in international shopping and product management. She holds a Master in International Management and Marketing from the University of Rennes 2 in France.',
        },
      ]
    },
    fr: {
      title: "Fondateurs",
      members: [
        {
          src: '/images/team-nicolas.png',
          name: 'Nicolás Samson',
          role: 'Fondateur et PDG',
          bio: 'Leader visionnaire et partenaire du groupe gastronomique Melting Cook, il se distingue par sa vaste expérience dans la gestion et l\'exploitation de restaurants et d\'hôtels. Depuis juin 2015, il a été la clé de l\'expansion et du succès de huit sites et quatre marques, gérant une équipe de 200 personnes. Auparavant, il a occupé le poste de directeur et de responsable des opérations au sein du groupe Le Duff en France. Sa passion pour le sport et un MBA en administration et gestion des affaires contribuent à sa reconnaissance en tant que leader innovant dans l\'industrie gastronomique.',
        },
        {
          src: '/images/team-fernando.png',
          name: 'Fernando Laurito',
          role: 'Cofondateur',
          bio: 'Fernando est passionné par la technologie, l\'innovation et le monde de l\'entrepreneuriat. Tout au long de ses plus de 15 ans d\'expérience, il a évolué dans des entreprises mondiales dans différents rôles de technologie et de transformation d\'entreprise. En 2019, il a fondé une entreprise technologique dédiée à la transformation numérique et une start-up de bien-être pour les personnes.',
        },
        {
          src: '/images/team-carolina.png',
          name: 'Carolina Iribarne',
          role: 'Cofondatrice',
          bio: 'Carolina combine une fusion unique d\'expérience dans la gastronomie et la mode. Au Chili, en tant qu\'entrepreneuse et partenaire depuis 9 ans, elle a stimulé la croissance de divers restaurants. Auparavant, Carolina a acquis 8 ans d\'expérience dans la vente au détail et le prêt-à-porter en France en travaillant avec des groupes prestigieux, se spécialisant dans les achats internationaux et la gestion de produits. Elle est titulaire d\'un Master en Management International et Marketing de l\'Université de Rennes 2 en France.',
        },
      ]
    },
    pt: {
      title: "Fundadores",
      members: [
        {
          src: '/images/team-nicolas.png',
          name: 'Nicolás Samson',
          role: 'Fundador e CEO',
          bio: 'Líder visionário e sócio no Grupo Gastronômico Melting Cook, destaca-se por sua vasta experiência na gestão e operação de restaurantes e hotéis. Desde junho de 2015, tem sido fundamental na expansão e sucesso de oito locais e quatro marcas, gerindo uma equipe de 200 pessoas. Anteriormente, ocupou o cargo de Diretor e Gerente de Operações no Grupo Le Duff na França. Sua paixão pelo esporte e um MBA em Administração de Empresas e Negócios contribuem para seu reconhecimento como um líder inovador na indústria gastronômica.',
        },
        {
          src: '/images/team-fernando.png',
          name: 'Fernando Laurito',
          role: 'Cofundador',
          bio: 'Fernando é um apaixonado por tecnologia, inovação e pelo mundo do empreendedorismo. Ao longo de seus mais de 15 anos de experiência, desenvolveu-se em empresas globais em diferentes funções de tecnologia e transformação de negócios. No ano de 2019, fundou uma empresa tecnológica dedicada à transformação digital e uma start-up de bem-estar para pessoas.',
        },
        {
          src: '/images/team-carolina.png',
          name: 'Carolina Iribarne',
          role: 'Cofundadora',
          bio: 'Carolina combina uma fusão única de experiência em gastronomia e moda. No Chile, como empresária e sócia há 9 anos, impulsionou o crescimento de diversos restaurantes. Anteriormente, Carolina adquiriu 8 anos de experiência em varejo e prêt-à-porter na França trabalhando com grupos de prestígio, especializando-se em compras internacionais e gestão de produtos. possui um Mestrado em Management e Marketing Internacional pela Universidade de Rennes 2 na França.',
        },
      ]
    }
  };

  const current = t(translations);

  return (
    <section className="team" id="equipo">
      <div className="container">
        <h2 className="team__title">{current.title}</h2>
        <div className="team__grid">
          {current.members.map((member) => (
            <div className="team__card" key={member.name}>
              <div className="team__card-img-wrap">
                <img src={member.src} alt={member.name} />
              </div>
              <div className="team__card-body">
                <h3 className="team__card-name">{member.name}</h3>
                <p  className="team__card-role">{member.role}</p>
                <p  className="team__card-bio">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

