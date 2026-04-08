const teamMembers = [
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
];

export default function Team() {
  return (
    <section className="team" id="equipo">
      <div className="container">
        <h2 className="team__title">Fundadores</h2>
        <div className="team__grid">
          {teamMembers.map((member) => (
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
