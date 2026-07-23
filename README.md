# 🌸 MODALLAS — Event & Design

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)

## 📖 Description

Site vitrine d'une agence de **décoration événementielle** au Bénin (mariages, anniversaires, corporate…). Le projet a été **migré d'un site statique multi-pages vers une application React** (Vite + React Router), en conservant **le rendu et le design à l'identique** — seule la stack technique a changé.

Chaque page est un composant, la navigation est gérée côté client, et toutes les interactions du site d'origine ont été portées en **hooks et composants React** : menu mobile, carrousel de témoignages infini, animations au défilement, filtres de galerie, timeline animée du processus, formulaire de contact (EmailJS), popup promotionnel, bandeau cookies, bouton retour-en-haut et WhatsApp flottant.

## 🔗 Démo

- **Site en ligne :** https://modallas.vercel.app

## 🗂️ Structure

```
modallas-react/
├── public/
│   └── images/              # visuels d'origine (galeries, hero, logo…)
├── src/
│   ├── components/          # Header, Footer, Testimonials, SiteWidgets
│   ├── hooks/               # useScrollAnimations
│   ├── pages/               # Home, APropos, Services, Realisations,
│   │                        # Processus, Contact, MentionsLegales,
│   │                        # PolitiqueConfidentialite, NotFound
│   ├── style.css            # design system d'origine (conservé)
│   ├── App.jsx              # routes + gestion du scroll
│   └── main.jsx
├── index.html
└── vercel.json              # fallback SPA
```

## 🛠️ Technologies

- **React 18** + **Vite**
- **React Router 6** (navigation multi-pages côté client)
- **Bootstrap 5** + **Font Awesome** (grille & icônes)
- **EmailJS** (formulaire de contact)
- CSS personnalisé (design system « or & forêt »)

## ✨ Fonctionnalités

- 🏠 8 pages : Accueil, À propos, Services, Réalisations, Processus, Contact, Mentions légales, Politique de confidentialité
- 🖼️ Galerie filtrable par catégorie + « voir plus / voir moins »
- 💬 Carrousel de témoignages à défilement infini (autoplay, flèches, dots, swipe)
- 🧭 Timeline animée du processus (révélation au défilement)
- 📩 Formulaire de devis avec envoi par email et modale de confirmation
- 🎉 Popup promotionnel avec compte à rebours, bandeau cookies, WhatsApp flottant
- 📱 100 % responsive

## 👤 Auteur

**Josué Hounkanrin** — JOJO.DEV's
Développeur Full-Stack · Cotonou, Bénin
🔗 [Portfolio](https://jojo-devs.vercel.app) · [GitHub](https://github.com/JOJODEVS-GIT)
