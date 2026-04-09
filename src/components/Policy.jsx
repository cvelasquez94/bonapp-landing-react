import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import Nav from './Nav';
import Footer from './Footer';

const Policy = () => {
  const { t, language } = useLanguage();

  const content = {
    es: {
      title: "Política de Privacidad y Términos de Uso",
      lastUpdated: "Última actualización: 3 de marzo de 2026",
      sections: [
        {
          id: "general",
          title: "1. Información General",
          text: "BonApp es una aplicación para la gestión operativa de restaurantes."
        },
        {
          id: "data",
          title: "2. Datos que recopilamos",
          list: [
            "Correo electrónico",
            "Nombre de usuario",
            "Actividad dentro de la aplicación"
          ]
        },
        {
          id: "registration",
          title: "3. Registro y Acceso",
          text: "Para utilizar BonApp, los usuarios deben registrarse previamente mediante su correo electrónico. Este registro es indispensable para acceder a las funcionalidades de la aplicación."
        },
        {
          id: "usage",
          title: "4. Uso de la información",
          text: "Utilizamos los datos para operar y mejorar el servicio."
        },
        {
          id: "sharing",
          title: "5. Compartición de datos",
          text: "No vendemos datos personales."
        },
        {
          id: "security",
          title: "6. Seguridad",
          text: "Utilizamos conexiones seguras (HTTPS) y control de acceso."
        },
        {
          id: "deletion",
          title: "7. Eliminación de cuenta",
          text: "Los usuarios tienen el derecho de eliminar su cuenta en cualquier momento. Esta opción está disponible dentro del perfil del usuario en la aplicación."
        },
        {
          id: "terms",
          title: "8. Términos de Uso",
          text: "El uso de la aplicación implica la aceptación de estos términos."
        },
        {
          id: "contact",
          title: "9. Contacto",
          text: "Email: contacto@bonapp.tech"
        },
        {
          id: "legal",
          title: "10. Información Legal",
          html: `Razón Social: Bonapp Tech SpA<br> RUT: 77.881.603-2<br> Dirección: Lo Beltrán 7909, Vitacura, Región Metropolitana, Chile`
        }
      ]
    },
    en: {
      title: "Privacy Policy and Terms of Use",
      lastUpdated: "Last updated: March 3, 2026",
      sections: [
        {
          id: "general",
          title: "1. General Information",
          text: "BonApp is an application for the operational management of restaurants."
        },
        {
          id: "data",
          title: "2. Data We Collect",
          list: [
            "Email address",
            "Username",
            "In-app activity"
          ]
        },
        {
          id: "registration",
          title: "3. Registration and Access",
          text: "To use BonApp, users must register in advance using their email address. This registration is essential to access the application's features."
        },
        {
          id: "usage",
          title: "4. Use of Information",
          text: "We use the data to operate and improve the service."
        },
        {
          id: "sharing",
          title: "5. Data Sharing",
          text: "We do not sell personal data."
        },
        {
          id: "security",
          title: "6. Security",
          text: "We use secure connections (HTTPS) and access control."
        },
        {
          id: "deletion",
          title: "7. Account Deletion",
          text: "Users have the right to delete their account at any time. This option is available within the user profile in the application."
        },
        {
          id: "terms",
          title: "8. Terms of Use",
          text: "The use of the application implies acceptance of these terms."
        },
        {
          id: "contact",
          title: "9. Contact",
          text: "Email: contacto@bonapp.tech"
        },
        {
          id: "legal",
          title: "10. Legal Information",
          html: `Company Name: Bonapp Tech SpA<br> TAX ID (RUT): 77.881.603-2<br> Address: Lo Beltrán 7909, Vitacura, Región Metropolitana, Chile`
        }
      ]
    },
    fr: {
      title: "Politique de confidentialité et conditions d'utilisation",
      lastUpdated: "Dernière mise à jour: 3 mars 2026",
      sections: [
        {
          id: "general",
          title: "1. Informations générales",
          text: "BonApp est une application pour la gestion opérationnelle des restaurants."
        },
        {
          id: "data",
          title: "2. Données que nous collectons",
          list: [
            "Adresse e-mail",
            "Nom d'utilisateur",
            "Activité dans l'application"
          ]
        },
        {
          id: "registration",
          title: "3. Inscription et accès",
          text: "Pour utiliser BonApp, les utilisateurs doivent s'inscrire au préalable par e-mail. Cette inscription est indispensable pour accéder aux fonctionnalités de l'application."
        },
        {
          id: "usage",
          title: "4. Utilisation de l'information",
          text: "Nous utilisons les données pour exploiter et améliorer le service."
        },
        {
          id: "sharing",
          title: "5. Partage de données",
          text: "Nous ne vendons pas de données personnelles."
        },
        {
          id: "security",
          title: "6. Sécurité",
          text: "Nous utilisons des connexions sécurisées (HTTPS) et un contrôle d'accès."
        },
        {
          id: "deletion",
          title: "7. Suppression du compte",
          text: "Les utilisateurs ont le droit de supprimer leur compte à tout moment. Cette option est disponible dans le profil de l'utilisateur dans l'application."
        },
        {
          id: "terms",
          title: "8. Conditions d'utilisation",
          text: "L'utilisation de l'application implique l'acceptation de ces conditions."
        },
        {
          id: "contact",
          title: "9. Contact",
          text: "Email: contacto@bonapp.tech"
        },
        {
          id: "legal",
          title: "10. Informations juridiques",
          html: `Raison sociale: Bonapp Tech SpA<br> RUT: 77.881.603-2<br> Adresse: Lo Beltrán 7909, Vitacura, Región Metropolitana, Chili`
        }
      ]
    },
    pt: {
      title: "Política de Privacidade e Termos de Uso",
      lastUpdated: "Última atualização: 3 de março de 2026",
      sections: [
        {
          id: "general",
          title: "1. Informações Gerais",
          text: "O BonApp é um aplicativo para a gestão operacional de restaurantes."
        },
        {
          id: "data",
          title: "2. Dados que coletamos",
          list: [
            "Endereço de e-mail",
            "Nome de usuário",
            "Atividade no aplicativo"
          ]
        },
        {
          id: "registration",
          title: "3. Registro e Acesso",
          text: "Para usar o BonApp, os usuários devem se registrar previamente por e-mail. Este registro é essencial para acessar as funcionalidades do aplicativo."
        },
        {
          id: "usage",
          title: "4. Uso da informação",
          text: "Usamos os dados para operar e melhorar o serviço."
        },
        {
          id: "sharing",
          title: "5. Compartilhamento de dados",
          text: "Não vendemos dados pessoais."
        },
        {
          id: "security",
          title: "6. Segurança",
          text: "Usamos conexões seguras (HTTPS) e controle de acesso."
        },
        {
          id: "deletion",
          title: "7. Exclusão de conta",
          text: "Os usuários têm o direito de excluir sua conta a qualquer momento. Esta opção está disponível no perfil do usuário no aplicativo."
        },
        {
          id: "terms",
          title: "8. Termos de Uso",
          text: "O uso do aplicativo implica a aceitação destes termos."
        },
        {
          id: "contact",
          title: "9. Contato",
          text: "E-mail: contacto@bonapp.tech"
        },
        {
          id: "legal",
          title: "10. Informações Legais",
          html: `Razão Social: Bonapp Tech SpA<br> RUT: 77.881.603-2<br> Endereço: Lo Beltrán 7909, Vitacura, Región Metropolitana, Chile`
        }
      ]
    }

  };

  const currentContent = t(content);

  return (
    <div className="policy-page">
      <Nav />
      <main className="container" style={{ padding: '60px 24px', maxWidth: '800px' }}>
        <header style={{ marginBottom: '60px', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '16px' }}>{currentContent.title}</h1>
          <p style={{ color: 'var(--gray-600)', fontSize: '1.1rem' }}>{currentContent.lastUpdated}</p>
        </header>

        <div className="policy-content">
          {currentContent.sections.map((section) => (
            <section key={section.id} style={{ marginBottom: '32px' }}>
              <h2>{section.title}</h2>
              {section.text && <p>{section.text}</p>}
              {section.list && (
                <ul>
                  {section.list.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              )}
              {section.html && (
                <div
                  dangerouslySetInnerHTML={{ __html: section.html }}
                />
              )}
            </section>
          ))}
        </div>

        <div style={{ marginTop: '80px', borderTop: '1px solid var(--gray-100)', paddingTop: '40px', textAlign: 'center' }}>
          <Link to="/" className="btn btn--primary">
            {language === 'es' ? 'Volver al Inicio' : 'Back to Home'}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );

};

export default Policy;
