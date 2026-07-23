import { Link } from 'react-router-dom';
import useScrollAnimations from '../hooks/useScrollAnimations';

const services = [
  { id: 'decoration', icon: 'fa-wand-magic-sparkles', title: 'Décoration événementielle', desc: 'Service clé en main pour mariages, anniversaires, baptêmes et événements professionnels.', items: ['Conception personnalisée', 'Installation complète', 'Démontage inclus'] },
  { id: 'scenographie', icon: 'fa-leaf', title: 'Scénographie florale', desc: 'Compositions florales sur mesure pour créer des ambiances uniques et poétiques.', items: ['Arches florales', 'Centres de table', 'Bouquets personnalisés'] },
  { id: 'location', icon: 'fa-shopping-bag', title: "Location d'articles", desc: "Large gamme d'articles décoratifs disponibles à la location.", items: ['Mobilier décoratif', 'Accessoires', 'Éléments lumineux'] },
  { id: 'conceptions', icon: 'fa-palette', title: 'Conceptions sur mesure', desc: 'Créations personnalisées adaptées à votre thème et budget.', items: ['Design exclusif', 'Fabrication artisanale', 'Conseils personnalisés'] },
  { id: 'support', icon: 'fa-users', title: 'Support professionnel', desc: 'Accompagnement pour décorateurs et agences événementielles.', items: ['Collaboration', 'Formation', "Partage d'expertise"] },
  { id: 'consultation', icon: 'fa-handshake', title: 'Consultation & Devis', desc: 'Rencontre gratuite pour discuter de votre projet.', items: ['Consultation gratuite', 'Devis détaillé', 'Sans engagement'] },
];

export default function Services() {
  useScrollAnimations();
  return (
    <>
      <section className="py-24 section-forest" style={{ marginTop: 80 }}>
        <div className="container">
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 900 }}>
            <h1 className="mb-4" style={{ color: 'white' }}>Nos Services</h1>
            <div className="gold-line" style={{ width: 96 }}></div>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.125rem', marginTop: '1.5rem' }}>
              Des solutions complètes pour sublimer vos événements
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <div className="row g-5">
            {services.map((s) => (
              <div key={s.id} className="col-12 col-md-6 col-lg-4 fade-in-up" id={s.id}>
                <div className="card-elegant">
                  <div className="card-icon"><i className={`fas ${s.icon}`}></i></div>
                  <h3 className="card-title">{s.title}</h3>
                  <p className="card-description">{s.desc}</p>
                  <ul className="mt-3" style={{ listStyle: 'none', padding: 0, color: 'var(--color-muted)' }}>
                    {s.items.map((it) => (
                      <li key={it}>
                        <i className="fas fa-check" style={{ color: 'var(--color-gold)', marginRight: '0.5rem' }}></i>{it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-background"></div>
        <div className="cta-overlay"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 800 }}>
            <h2 className="mb-4" style={{ color: 'white' }}>Prêt à créer votre événement de rêve ?</h2>
            <p className="mb-5" style={{ fontSize: '1.125rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Contactez-nous pour discuter de votre projet et recevoir un devis personnalisé.
            </p>
            <Link to="/contact" className="btn btn-gold">Demander un devis</Link>
          </div>
        </div>
      </section>
    </>
  );
}
