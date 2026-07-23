import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import useScrollAnimations from '../hooks/useScrollAnimations';

const filters = [
  { key: 'all', label: 'Tous' },
  { key: 'mariage', label: 'Mariages' },
  { key: 'anniversaire', label: 'Anniversaires' },
  { key: 'corporate', label: 'Corporate' },
  { key: 'temoignages', label: 'Témoignages' },
  { key: 'autres', label: 'Autres' },
];

const items = [
  { img: 'MARIAGE/MA_1.webp', alt: 'Mariage élégant', title: 'Mariage élégant', cat: 'Ambiance romantique', category: 'mariage' },
  { img: 'MARIAGE/MA_2.webp', alt: 'Réception mariage', title: 'Réception mariage', cat: 'Luxe et raffinement', category: 'mariage' },
  { img: 'MARIAGE/MA_3.webp', alt: 'Décoration florale mariage', title: 'Décoration florale', cat: 'Scénographie poétique', category: 'mariage' },
  { img: 'MARIAGE/MA_4.webp', alt: 'Cérémonie mariage', title: 'Cérémonie de mariage', cat: 'Moment inoubliable', category: 'mariage' },
  { img: 'ANNIVERSAIRE/AN_1.JPG.webp', alt: 'Anniversaire enfant', title: 'Anniversaire enfant', cat: 'Couleurs vives', category: 'anniversaire' },
  { img: 'ANNIVERSAIRE/AN_2.webp', alt: 'Anniversaire adulte', title: 'Anniversaire adulte', cat: 'Soirée élégante', category: 'anniversaire' },
  { img: 'ANNIVERSAIRE/AN_3.webp', alt: "Fête d'anniversaire", title: "Fête d'anniversaire", cat: 'Décoration festive', category: 'anniversaire' },
  { img: 'CORPORATE/CO_1.webp', alt: 'Événement corporate', title: 'Événement corporate', cat: 'Ambiance professionnelle', category: 'corporate' },
  { img: 'CORPORATE/CO_2.webp', alt: 'Séminaire entreprise', title: 'Séminaire entreprise', cat: 'Setup professionnel', category: 'corporate' },
  { img: 'AUTRE/AU_1.webp', alt: 'Baptême', title: 'Baptême', cat: 'Douceur et élégance', category: 'autres' },
  { img: 'AUTRE/AU_2.webp', alt: 'Baby shower', title: 'Baby shower', cat: 'Ambiance douce', category: 'autres' },
  { img: 'AUTRE/AU_3.webp', alt: 'Fiançailles', title: 'Fiançailles', cat: 'Moment romantique', category: 'autres' },
  // Éléments cachés (révélés via « Voir plus »)
  { img: 'CORPORATE/CO_3.webp', alt: 'Gala entreprise', title: 'Gala entreprise', cat: 'Prestige et raffinement', category: 'corporate', hidden: true },
  { img: 'ANNIVERSAIRE/AN_4.webp', alt: 'Anniversaire thème', title: 'Anniversaire thème', cat: 'Décoration unique', category: 'anniversaire', hidden: true },
  { img: 'ANNIVERSAIRE/AN_5.JPG.webp', alt: 'Sweet sixteen', title: 'Sweet sixteen', cat: 'Fête mémorable', category: 'anniversaire', hidden: true },
  { img: 'ANNIVERSAIRE/AN_6.webp', alt: 'Anniversaire surprise', title: 'Anniversaire surprise', cat: 'Décor spectaculaire', category: 'anniversaire', hidden: true },
  { img: 'AUTRE/AU_4.webp', alt: 'Dîner privé', title: 'Dîner privé', cat: 'Atmosphère chaleureuse', category: 'autres', hidden: true },
  { img: 'AUTRE/AU_5.webp', alt: 'Communion', title: 'Communion', cat: 'Cérémonie spirituelle', category: 'autres', hidden: true },
  { img: 'AUTRE/AU_6.webp', alt: 'Graduation', title: 'Graduation', cat: 'Célébration de réussite', category: 'autres', hidden: true },
  { img: 'AUTRE/AU_7.webp', alt: 'Brunch festif', title: 'Brunch festif', cat: 'Ambiance conviviale', category: 'autres', hidden: true },
  { img: 'AUTRE/AU_8.JPG.webp', alt: 'Réception privée', title: 'Réception privée', cat: 'Décor personnalisé', category: 'autres', hidden: true },
  { img: 'AUTRE/AU_9.webp', alt: 'Soirée thématique', title: 'Soirée thématique', cat: 'Décoration créative', category: 'autres', hidden: true },
  { img: 'AUTRE/AU_10.webp', alt: 'Cocktail privé', title: 'Cocktail privé', cat: 'Raffinement moderne', category: 'autres', hidden: true },
  { img: 'AUTRE/AU_11.webp', alt: 'Fête familiale', title: 'Fête familiale', cat: 'Moments de partage', category: 'autres', hidden: true },
  { img: 'TEMOIGNAGE/TE_1.webp', alt: 'Témoignage client', title: 'Retour client', cat: 'Mariage - Décembre 2025', category: 'temoignages' },
  { img: 'TEMOIGNAGE/TE_2.webp', alt: 'Témoignage client', title: 'Retour client', cat: 'Anniversaire - Janvier 2026', category: 'temoignages' },
  { img: 'TEMOIGNAGE/TE_3.webp', alt: 'Témoignage client', title: 'Retour client', cat: 'Événement - Janvier 2026', category: 'temoignages' },
];

export default function Realisations() {
  useScrollAnimations();
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const gridRef = useRef(null);

  const headerH = () => document.querySelector('.header')?.offsetHeight || 0;

  const toggleLoadMore = () => {
    if (!expanded) {
      setExpanded(true);
      setTimeout(() => {
        const firstHidden = gridRef.current?.querySelector('.portfolio-grid-item.hidden-item');
        if (firstHidden) {
          const top = firstHidden.getBoundingClientRect().top + window.pageYOffset - headerH() - 20;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 120);
    } else {
      setExpanded(false);
      if (gridRef.current) {
        const top = gridRef.current.getBoundingClientRect().top + window.pageYOffset - headerH() - 100;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <section className="py-24 section-forest" style={{ marginTop: 80 }}>
        <div className="container">
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 900 }}>
            <h1 className="mb-4" style={{ color: 'white' }}>Nos Réalisations</h1>
            <div className="gold-line" style={{ width: 96 }}></div>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.125rem', marginTop: '1.5rem' }}>
              Découvrez quelques-uns de nos projets qui ont marqué les esprits
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="text-center fade-in-up">
            {filters.map((f) => (
              <button
                key={f.key}
                className={`filter-btn${filter === f.key ? ' active' : ''}`}
                data-filter={f.key}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 mb-16">
        <div className="container">
          <div className="row g-4" id="portfolioGrid" ref={gridRef}>
            {items.map((it, i) => {
              const match = filter === 'all' || it.category === filter;
              const cls = [
                'col-12 col-sm-6 col-lg-4 fade-in-up portfolio-grid-item',
                it.hidden ? 'hidden-item' : '',
                it.hidden && expanded ? 'show' : '',
                match ? 'filtered-in' : 'filtered-out',
              ].filter(Boolean).join(' ');
              return (
                <div key={i} className={cls}>
                  <div className="portfolio-item" data-category={it.category}>
                    <img src={`/images/${it.img}`} alt={it.alt} loading="lazy" decoding="async" />
                    <div className="portfolio-overlay"></div>
                    <div className="portfolio-info">
                      <h3 className="portfolio-title">{it.title}</h3>
                      <p className="portfolio-category">{it.cat}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-5" id="loadMoreContainer">
            <button className="btn btn-gold" onClick={toggleLoadMore}>
              <i className={`fas ${expanded ? 'fa-minus-circle' : 'fa-plus-circle'} me-2`}></i>
              <span>{expanded ? 'Voir moins de réalisations' : 'Voir plus de réalisations'}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-background"></div>
        <div className="cta-overlay"></div>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="text-center mx-auto fade-in-up" style={{ maxWidth: 800 }}>
            <h2 className="mb-4" style={{ color: 'white' }}>Votre projet sera notre prochaine réalisation</h2>
            <p className="mb-5" style={{ fontSize: '1.125rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Chaque événement est unique. Créons ensemble votre histoire.
            </p>
            <Link to="/contact" className="btn btn-gold">Démarrer votre projet</Link>
          </div>
        </div>
      </section>
    </>
  );
}
