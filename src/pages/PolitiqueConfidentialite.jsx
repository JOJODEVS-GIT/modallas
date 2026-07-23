import useScrollAnimations from '../hooks/useScrollAnimations';

export default function PolitiqueConfidentialite() {
  useScrollAnimations();
  return (
    <>
      <section className="py-24 section-forest" style={{ marginTop: 80 }}>
        <div className="container">
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 900 }}>
            <h1 className="mb-4" style={{ color: 'white' }}>Politique de Confidentialité</h1>
            <div className="gold-line" style={{ width: 96 }}></div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <div className="mx-auto" style={{ maxWidth: 800 }}>
            <div className="mb-5">
              <h2 className="mb-3">1. Introduction</h2>
              <p>Modallas's Event &amp; Design s'engage à protéger la vie privée des utilisateurs de son site internet. La présente politique de confidentialité décrit les types de données personnelles que nous collectons, comment nous les utilisons et les mesures que nous prenons pour les protéger.</p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">2. Responsable du traitement</h2>
              <p>Le responsable du traitement des données personnelles est :</p>
              <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
                <li><strong>Modallas's Event &amp; Design</strong></li>
                <li>Quartier Zogbo, Cotonou, Bénin</li>
                <li>Email : modallasseventanddesign@gmail.com</li>
                <li>Téléphone : +229 01 62 68 50 58</li>
              </ul>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">3. Données collectées</h2>
              <p>Nous collectons les données personnelles suivantes :</p>
              <h4>3.1 Données fournies volontairement</h4>
              <ul>
                <li><strong>Formulaire de contact :</strong> nom, email, téléphone, type d'événement, date, budget, message</li>
                <li><strong>Demande de devis :</strong> informations relatives à votre projet d'événement</li>
              </ul>
              <h4 className="mt-4">3.2 Données collectées automatiquement</h4>
              <ul>
                <li>Adresse IP</li>
                <li>Type de navigateur</li>
                <li>Pages visitées et durée de visite</li>
                <li>Données de cookies (voir section 7)</li>
              </ul>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">4. Finalités du traitement</h2>
              <p>Vos données personnelles sont collectées et traitées pour les finalités suivantes :</p>
              <ul>
                <li>Répondre à vos demandes de contact et de devis</li>
                <li>Vous fournir nos services de décoration événementielle</li>
                <li>Améliorer notre site et nos services</li>
                <li>Vous envoyer des communications commerciales (avec votre consentement)</li>
                <li>Respecter nos obligations légales</li>
              </ul>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">5. Base légale du traitement</h2>
              <p>Le traitement de vos données est fondé sur :</p>
              <ul>
                <li><strong>Votre consentement</strong> : lors de l'envoi du formulaire de contact</li>
                <li><strong>L'exécution d'un contrat</strong> : pour la fourniture de nos services</li>
                <li><strong>Notre intérêt légitime</strong> : amélioration de nos services et de notre site</li>
              </ul>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">6. Destinataires des données</h2>
              <p>Vos données peuvent être partagées avec :</p>
              <ul>
                <li>Notre équipe interne pour le traitement de votre demande</li>
                <li>Nos prestataires techniques (hébergement, envoi d'emails)</li>
                <li>Les autorités compétentes si la loi l'exige</li>
              </ul>
              <p>Nous ne vendons ni ne louons vos données personnelles à des tiers.</p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">7. Cookies</h2>
              <p>Notre site utilise des cookies pour :</p>
              <ul>
                <li><strong>Cookies essentiels :</strong> nécessaires au fonctionnement du site</li>
                <li><strong>Cookies de performance :</strong> pour analyser l'utilisation du site</li>
                <li><strong>Cookies tiers :</strong> Google Maps, réseaux sociaux</li>
              </ul>
              <p>Vous pouvez gérer vos préférences de cookies via le bandeau de consentement ou les paramètres de votre navigateur.</p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">8. Durée de conservation</h2>
              <p>Vos données sont conservées pendant :</p>
              <ul>
                <li><strong>Données de contact :</strong> 3 ans à compter du dernier contact</li>
                <li><strong>Données clients :</strong> durée de la relation commerciale + 5 ans</li>
                <li><strong>Cookies :</strong> maximum 13 mois</li>
              </ul>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">9. Vos droits</h2>
              <p>Conformément à la réglementation applicable, vous disposez des droits suivants :</p>
              <ul>
                <li><strong>Droit d'accès :</strong> obtenir une copie de vos données</li>
                <li><strong>Droit de rectification :</strong> corriger vos données inexactes</li>
                <li><strong>Droit d'effacement :</strong> demander la suppression de vos données</li>
                <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
                <li><strong>Droit à la portabilité :</strong> recevoir vos données dans un format structuré</li>
                <li><strong>Droit de retrait du consentement :</strong> retirer votre consentement à tout moment</li>
              </ul>
              <p>Pour exercer ces droits, contactez-nous à : <strong>modallasseventanddesign@gmail.com</strong></p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">10. Sécurité des données</h2>
              <p>Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre tout accès non autorisé, modification, divulgation ou destruction.</p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">11. Modifications</h2>
              <p>Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Les modifications prendront effet dès leur publication sur le site. Nous vous encourageons à consulter régulièrement cette page.</p>
            </div>

            <div className="mb-5">
              <h2 className="mb-3">12. Contact</h2>
              <p>Pour toute question concernant cette politique de confidentialité ou vos données personnelles :</p>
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
