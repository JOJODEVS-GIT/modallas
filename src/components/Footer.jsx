import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* About */}
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/images/logo.webp" alt="Modallas's Event & Design" />
            </div>
            <p>
              Votre partenaire de confiance pour créer des événements mémorables
              et élégants.
            </p>
            <div className="social-links">
              <a href="https://m.facebook.com/p/The-Modallass-Event-61560320120342" aria-label="Facebook" target="_blank" rel="noreferrer"><i className="fab fa-facebook-f"></i></a>
              <a href="https://www.instagram.com/modallas_s_event_and_design?igsh=MXh6d29zMXgweHJ5ZA%3D%3D&utm_source=qr" aria-label="Instagram" target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a>
              <a href="https://www.tiktok.com/@modallasseventanddesign?_r=1&_t=ZM-92yyIZ3mFvn" target="_blank" aria-label="TikTok" rel="noreferrer"><i className="fab fa-tiktok"></i></a>
              <a href="https://m.facebook.com/p/The-Modallass-Event-61560320120342" aria-label="Messenger" target="_blank" rel="noreferrer"><i className="fab fa-facebook-messenger"></i></a>
            </div>
          </div>
          {/* Quick Links */}
          <div className="footer-section">
            <h4>Liens rapides</h4>
            <p><Link to="/">Accueil</Link></p>
            <p><Link to="/a-propos">À propos</Link></p>
            <p><Link to="/services">Services</Link></p>
            <p><Link to="/realisations">Réalisations</Link></p>
            <p><Link to="/contact">Contact</Link></p>
          </div>
          {/* Services */}
          <div className="footer-section">
            <h4>Nos services</h4>
            <p><Link to="/services#decoration">Décoration événementielle</Link></p>
            <p><Link to="/services#scenographie">Scénographie florale</Link></p>
            <p><Link to="/services#location">Location d'articles</Link></p>
            <p><Link to="/services#conceptions">Conceptions sur mesure</Link></p>
          </div>
          {/* Contact */}
          <div className="footer-section">
            <h4>Contact</h4>
            <p><i className="fas fa-phone"></i> +229 01 62 68 50 58</p>
            <p>
              <i className="fas fa-envelope"></i> modallasseventanddesign <br />
              <span>@gmail.com</span>
            </p>
            <p>
              <i className="fas fa-map-marker-alt"></i> Quartier Zogbo, Cotonou,
              Bénin
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Modallas's Event &amp; Design. Tous droits réservés.</p>
          <p className="footer-legal-links">
            <Link to="/mentions-legales">Mentions légales</Link> |{' '}
            <Link to="/politique-confidentialite">Politique de confidentialité</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
