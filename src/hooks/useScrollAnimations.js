import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Réplique de initScrollAnimations() : révèle les éléments .fade-in-up à l'entrée dans le viewport.
// Relancé à chaque changement de page.
export default function useScrollAnimations() {
  const location = useLocation();

  useEffect(() => {
    const animatedElements = document.querySelectorAll('.fade-in-up');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(30px)';
            entry.target.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
            setTimeout(() => {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'translateY(0)';
            }, 100);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    animatedElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);
}
