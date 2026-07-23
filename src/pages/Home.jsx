import { Link } from 'react-router-dom';
import useScrollAnimations from '../hooks/useScrollAnimations';
import Testimonials from '../components/Testimonials';

const expertises = [
  { icon: 'fa-hand-sparkles', title: 'Décoration événementielle clé en main', desc: 'De la conception à la réalisation' },
  { icon: 'fa-leaf', title: 'Scénographie florale', desc: 'Compositions uniques et poétiques' },
  { icon: 'fa-shopping-bag', title: "Location & vente d'articles", desc: 'Accessoires et matériel de qualité' },
  { icon: 'fa-palette', title: 'Conceptions sur mesure', desc: 'Créations personnalisées selon vos envies' },
  { icon: 'fa-users', title: 'Accompagnement professionnel', desc: 'Support pour décorateurs & agences' },
];

const portfolio = [
  { img: 'images/MARIAGE/MA_3.webp', alt: 'Mariage élégant', title: 'Mariage', cat: 'Ambiance romantique' },
  { img: 'images/ANNIVERSAIRE/AN_5.JPG.webp', alt: "Anniversaire d'enfant", title: 'Anniversaire', cat: 'Couleurs vives' },
  { img: 'images/CORPORATE/CO_1.webp', alt: 'corporate', title: 'Corporate', cat: 'Ambiance professionnelle' },
  { img: 'images/AUTRE/AU_9.webp', alt: 'Dîner privé', title: 'Dîner privé', cat: 'Atmosphère chaleureuse' },
  { img: 'images/AUTRE/AU_5.webp', alt: 'Baptême', title: 'Baptême', cat: 'Douceur et élégance' },
  { img: 'images/ANNIVERSAIRE/AN_2.webp', alt: 'Réception hôtel', title: 'Réception hôtel', cat: 'Raffinement moderne' },
];

const partners = ['Hôtel Azalai', 'Villa Karo', 'Palais des Congrès', 'Le Jardin Secret', 'Golden Events'];

export default function Home() {
  useScrollAnimations();

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-background" style={{ backgroundImage: 'url("/images/hero.webp")' }}></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Quand la décoration devient une émotion</h1>
          <p className="hero-description">
            Modallas's Event &amp; Design imagine, crée et sublime vos événements à
            travers des décors floraux et scénographies élégantes, pensés pour
            marquer les esprits.
          </p>
          <div className="hero-buttons">
            <Link to="/contact" className="btn btn-gold">Demander un devis</Link>
            <Link to="/realisations" className="btn btn-outline-white">Découvrir nos réalisations</Link>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-indicator-inner">
            <div className="scroll-indicator-dot"></div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24">
        <div className="container">
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 900 }}>
            <h2 className="mb-4">Qui sommes-nous</h2>
            <div className="gold-line" style={{ width: 96 }}></div>
            <p className="text-muted" style={{ fontSize: '1.125rem', lineHeight: 1.8 }}>
              Chez Modallas's Event &amp; Design, nous croyons que chaque célébration
              mérite d'être exceptionnelle. Notre équipe passionnée met son sens
              du détail, son écoute attentive et son esthétique soignée au service
              de vos événements. Nous transformons chaque occasion en une
              expérience mémorable, où l'élégance et l'émotion se rencontrent.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERTISES */}
      <section className="py-24 section-cream">
        <div className="container">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="mb-4">Nos expertises</h2>
            <div className="gold-line" style={{ width: 96 }}></div>
          </div>
          <div className="row g-4">
            {expertises.map((e) => (
              <div key={e.title} className="col-12 col-md-6 col-lg-4 col-xl fade-in-up">
                <div className="card-elegant text-center">
                  <div className="card-icon"><i className={`fas ${e.icon}`}></i></div>
                  <h3 className="card-title">{e.title}</h3>
                  <p className="card-description">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="py-24">
        <div className="container">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="mb-4">Nos réalisations</h2>
            <div className="gold-line" style={{ width: 96 }}></div>
          </div>
          <div className="row g-4">
            {portfolio.map((p) => (
              <div key={p.img} className="col-12 col-sm-6 col-lg-4 fade-in-up">
                <div className="portfolio-item">
                  <img src={`/${p.img}`} alt={p.alt} loading="lazy" decoding="async" />
                  <div className="portfolio-overlay"></div>
                  <div className="portfolio-info">
                    <h3 className="portfolio-title">{p.title}</h3>
                    <p className="portfolio-category">{p.cat}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5 fade-in-up">
            <Link to="/realisations" className="btn btn-gold">Voir toutes nos réalisations</Link>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="py-16 section-cream">
        <div className="container">
          <div className="text-center mb-5 fade-in-up">
            <h2 className="mb-4">Ils nous font confiance</h2>
            <div className="gold-line" style={{ width: 64 }}></div>
          </div>
          <div className="d-flex flex-wrap justify-content-center align-items-center gap-4 fade-in-up">
            {partners.map((p) => <div key={p} className="partner-logo">{p}</div>)}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24" style={{ overflow: 'hidden' }}>
        <div className="container" style={{ overflow: 'hidden' }}>
          <div className="text-center mb-16 fade-in-up">
            <h2 className="mb-4">Ce que disent nos clients</h2>
            <div className="gold-line" style={{ width: 96 }}></div>
          </div>
          <Testimonials />
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-background"></div>
        <div className="cta-overlay"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 800 }}>
            <h2 className="mb-4" style={{ color: 'white' }}>Créons quelque chose d'émouvant ensemble</h2>
            <p className="mb-5" style={{ fontSize: '1.125rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Contactez-nous dès aujourd'hui pour transformer votre événement en un moment inoubliable.
            </p>
            <Link to="/contact" className="btn btn-gold">Demander un devis gratuit</Link>
          </div>
        </div>
      </section>
    </>
  );
}
