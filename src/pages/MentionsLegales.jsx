import { Link } from 'react-router-dom';
import useScrollAnimations from '../hooks/useScrollAnimations';

export default function MentionsLegales() {
  useScrollAnimations();
  return (
    <>
      <section className="py-24 section-forest" style={{ marginTop: 80 }}>
        <div className="container">
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 900 }}>
            <h1 className="mb-4" style={{ color: 'white' }}>Mentions Légales</h1>
            <div className="gold-line" style={{ width: 96 }}></div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <div className="mx-auto" style={{ maxWidth: 800 }}>
            <div className="mb-5">
              <h2 className="mb-3">1. Éditeur du site</h2>
              <p>Le site <strong>modallas-event-design.netlify.app</strong> est édité par :</p>
              <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
                <li><strong>Raison sociale :</strong> Modallas's Event &amp; Design</li>
                <li><strong>Forme juridique :</strong> Entreprise individuelle</li>
                <li><strong>Siège social :</strong> Quartier Zogbo, Cotonou, Bénin</li>
                <li><strong>Téléphone :</strong> +229 01 62 68 50 58</li>
                <li><strong>Email :</strong> modallasseventanddesign@gmail.com</li>
                <li><strong>Directeur de la publication :</strong> Modallas's Event &amp; Design</li>
              </ul>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">2. Hébergement</h2>
              <p>Ce site est hébergé par :</p>
              <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
                <li><strong>Hébergeur :</strong> [Nom de l'hébergeur]</li>
                <li><strong>Adresse :</strong> [Adresse de l'hébergeur]</li>
                <li><strong>Site web :</strong> [URL de l'hébergeur]</li>
              </ul>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">3. Propriété intellectuelle</h2>
              <p>L'ensemble du contenu de ce site (textes, images, logos, vidéos, graphismes, etc.) est la propriété exclusive de Modallas's Event &amp; Design ou de ses partenaires, et est protégé par les lois relatives à la propriété intellectuelle.</p>
              <p>Toute reproduction, représentation, modification, publication ou adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable de Modallas's Event &amp; Design.</p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">4. Limitation de responsabilité</h2>
              <p>Modallas's Event &amp; Design ne pourra être tenu responsable des dommages directs ou indirects résultant de l'accès ou de l'utilisation du site, y compris l'inaccessibilité, les pertes de données, détériorations, destructions ou virus pouvant affecter l'équipement informatique de l'utilisateur.</p>
              <p>Les informations contenues sur ce site sont aussi précises que possible et le site est périodiquement remis à jour, mais peut toutefois contenir des inexactitudes, des omissions ou des lacunes.</p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">5. Liens hypertextes</h2>
              <p>Le site peut contenir des liens hypertextes vers d'autres sites internet. Modallas's Event &amp; Design n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.</p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">6. Données personnelles</h2>
              <p>Pour plus d'informations sur la collecte et le traitement de vos données personnelles, veuillez consulter notre <Link to="/politique-confidentialite" style={{ color: 'var(--color-gold)' }}>Politique de Confidentialité</Link>.</p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">7. Cookies</h2>
              <p>Ce site utilise des cookies pour améliorer l'expérience utilisateur. En naviguant sur ce site, vous acceptez l'utilisation de cookies conformément à notre politique de confidentialité.</p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">8. Droit applicable</h2>
              <p>Les présentes mentions légales sont régies par le droit béninois. En cas de litige, les tribunaux de Cotonou seront seuls compétents.</p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">9. Contact</h2>
              <p>Pour toute question relative aux présentes mentions légales, vous pouvez nous contacter :</p>
              <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
                <li><i className="fas fa-envelope me-2" style={{ color: 'var(--color-gold)' }}></i> modallasseventanddesign@gmail.com</li>
                <li><i className="fas fa-phone me-2" style={{ color: 'var(--color-gold)' }}></i> +229 01 62 68 50 58</li>
              </ul>
            </div>

            <p className="text-muted"><em>Dernière mise à jour : Février 2026</em></p>
          </div>
        </div>
      </section>
    </>
  );
}
