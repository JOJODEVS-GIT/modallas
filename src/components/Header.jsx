import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Accueil' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/services', label: 'Services' },
  { to: '/realisations', label: 'Réalisations' },
  { to: '/processus', label: 'Processus' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(!isHomePage);
  const headerRef = useRef(null);

  // Effet scroll de l'en-tête (initHeader) + classe body.home-page
  useEffect(() => {
    if (isHomePage) {
      document.body.classList.add('home-page');
      const onScroll = () => setScrolled(Math.max(0, window.scrollY) > 50);
      onScroll();
      window.addEventListener('scroll', onScroll);
      return () => window.removeEventListener('scroll', onScroll);
    }
    document.body.classList.remove('home-page');
    setScrolled(true);
  }, [isHomePage]);

  // Fermer le menu au changement de page
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  // Fermer le menu mobile en repassant en desktop (handleResize)
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Fermer le menu au clic extérieur
  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [menuOpen]);

  return (
    <header ref={headerRef} className={`header${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <div className="logo">
          <Link to="/">
            <img src="/images/logo.webp" alt="Modallas's Event & Design" />
          </Link>
        </div>
        <nav>
          <ul className={`nav-menu${menuOpen ? ' active' : ''}`}>
            <button className="nav-close" aria-label="Fermer le menu" onClick={() => setMenuOpen(false)}>
              <i className="fas fa-times"></i>
            </button>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="nav-cta-mobile">
              <Link to="/contact" className="nav-btn-cta" onClick={() => setMenuOpen(false)}>
                <i className="fas fa-file-invoice"></i>
                <span>Devis Gratuit</span>
              </Link>
            </li>
          </ul>
          <button
            className={`menu-toggle${menuOpen ? ' active' : ''}`}
            aria-label="Toggle menu"
            onClick={(e) => { e.stopPropagation(); setMenuOpen((v) => !v); }}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </nav>

        <div className="nav-cta">
          <Link to="/contact" className="nav-btn-cta">
            <i className="fas fa-file-invoice"></i>
            <span>Devis Gratuit</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
