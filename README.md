# Portfolio oumarfl.com

Portfolio personnel d'Oumar Pathé Bah, développeur full-stack basé à Conakry.

**Site :** https://www.oumarfl.com  
**Stack :** Next.js 14 · React 18 · Tailwind CSS · Resend · Vercel

---

## Démarrage local

```bash
npm install
cp .env.example .env.local   # puis renseigner RESEND_API_KEY
npm run dev
```

## Variables d'environnement

| Variable | Obligatoire | Description |
|---|---|---|
| `RESEND_API_KEY` | Oui | Clé API Resend pour l'envoi des e-mails de contact |

Créer le fichier `.env.local` à partir de `.env.example`. Ne jamais committer `.env.local`.

## Structure

```
app/
  layout.js        Métadonnées, canonical, OpenGraph
  page.js          Assemblage des sections (SSR)
  globals.css      Styles de base
  sitemap.js       Sitemap généré automatiquement
  robots.js        Règles robots.txt
  api/contact/     Route API formulaire de contact
components/
  Header.jsx       Navigation (client — bascule thème)
  Hero.jsx         Introduction
  Projects.jsx     Liste des projets (client — hover)
  About.jsx        À propos + expertise
  Contact.jsx      Liens directs + formulaire (client)
  SectionTitle.jsx Titre de section
  Footer.jsx       Pied de page
data/
  content.js       Toutes les données du site
public/
  images/projects/ Captures d'écran des projets
```

## Déploiement

Le site est déployé automatiquement sur Vercel à chaque push sur `main`.  
Configurer `RESEND_API_KEY` dans les variables d'environnement Vercel.
