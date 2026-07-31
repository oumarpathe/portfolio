# 🏗️ ARCHITECTURE DIAGRAMS & VISUAL GUIDES

## 📊 ARCHITECTURE GLOBALE DU PORTFOLIO MERN

```
┌────────────────────────────────────────────────────────────────┐
│                         UTILISATEUR (USER)                     │
│                      Browser / Mobile App                       │
└────────────────────────┬─────────────────────────────────────┘
                         │
                    HTTPS / HTTP
                         │
        ┌────────────────┴────────────────┐
        │                                 │
   ┌────▼──────┐                    ┌────▼──────┐
   │  FRONTEND  │◄──────API────────►│  BACKEND   │
   │   (React)  │    (REST/JSON)    │ (Node.js)  │
   └───────┬────┘                    └────┬───────┘
           │                              │
      Files:                         Files:
      - Hero.jsx                     - projectController.js
      - About.jsx                    - contactController.js
      - Projects.jsx                 - projectRoutes.js
      - Contact.jsx                  - contactRoutes.js
           │                              │
           │                         ┌────▼──────────┐
           │                         │   Middleware   │
           │                         ├────────────────┤
           │                         │ - CORS         │
           │                         │ - Validation   │
           │                         │ - Error handle │
           │                         │ - Rate limit   │
           │                         └────┬───────────┘
           │                              │
           │                    ┌─────────▼──────────┐
           │                    │    MongoDB Atlas   │
           │                    │   (Cloud Database) │
           │                    │                    │
           │                    │ Collections:       │
           │                    │ - projects         │
           │                    │ - contacts         │
           │                    │ - blogposts        │
           │                    └────────────────────┘
           │
     Assets:
     - CSS (Tailwind)
     - Images
     - Icons
           │
    ┌──────▼──────┐
    │   Vercel    │  (Frontend Hosting)
    │   CDN       │
    └─────────────┘

    ┌──────────────────────────────────────────────┐
    │           BACKEND DEPLOYMENT                 │
    │  Heroku / Railway / DigitalOcean             │
    │  - Node.js runtime                          │
    │  - Express app                              │
    │  - Services (email, cache, etc.)            │
    │  - Logging & monitoring                     │
    └──────────────────────────────────────────────┘
```

---

## 🗂️ STRUCTURE DE DOSSIERS DÉTAILLÉE

```
portfolio-mern/                          [Monorepo root]
│
├── 📁 client/                           [Frontend React]
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── index.html                  [Entrypoint HTML]
│   │   └── manifest.json               [PWA manifest]
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/                 [Réutilisables]
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Navigation.jsx
│   │   │   │   └── Loading.jsx
│   │   │   │
│   │   │   ├── sections/               [Sections pages]
│   │   │   │   ├── Hero.jsx
│   │   │   │   ├── About.jsx
│   │   │   │   ├── Skills.jsx
│   │   │   │   ├── Projects.jsx
│   │   │   │   ├── Blog.jsx
│   │   │   │   ├── Contact.jsx
│   │   │   │   └── ValueAdd.jsx
│   │   │   │
│   │   │   ├── projects/               [Project specifiques]
│   │   │   │   ├── ProjectCard.jsx
│   │   │   │   └── ProjectModal.jsx
│   │   │   │
│   │   │   └── ui/                     [UI primitives]
│   │   │       ├── Button.jsx
│   │   │       ├── Card.jsx
│   │   │       ├── Modal.jsx
│   │   │       └── Toast.jsx
│   │   │
│   │   ├── pages/                      [Page components]
│   │   │   ├── HomePage.jsx            [Home avec toutes sections]
│   │   │   ├── ProjectDetailPage.jsx   [Detail projet]
│   │   │   ├── BlogPage.jsx
│   │   │   ├── BlogPostPage.jsx
│   │   │   └── NotFoundPage.jsx        [404]
│   │   │
│   │   ├── hooks/                      [Custom React hooks]
│   │   │   ├── useWindowSize.js        [Responsive tracking]
│   │   │   ├── useIntersection.js      [Lazy load observer]
│   │   │   ├── useScrollPosition.js    [Scroll tracking]
│   │   │   ├── useFetch.js             [API calls]
│   │   │   └── useLocalStorage.js      [Persistence]
│   │   │
│   │   ├── context/                    [Context API]
│   │   │   ├── ThemeContext.js         [Dark/light mode]
│   │   │   └── NavContext.js           [Nav state]
│   │   │
│   │   ├── redux/                      [Optional: state mgmt]
│   │   │   ├── store.js
│   │   │   ├── slices/
│   │   │   │   ├── projectSlice.js
│   │   │   │   └── uiSlice.js
│   │   │   └── middlewares/
│   │   │
│   │   ├── services/                   [API & utils]
│   │   │   ├── api/
│   │   │   │   ├── projectApi.js       [Projects endpoints]
│   │   │   │   ├── contactApi.js       [Contact endpoints]
│   │   │   │   ├── blogApi.js          [Blog endpoints]
│   │   │   │   └── axios.config.js     [Axios setup]
│   │   │   │
│   │   │   └── utils/
│   │   │       ├── formatters.js       [Date, money, etc.]
│   │   │       ├── validators.js       [Form validation]
│   │   │       └── storage.js          [LocalStorage helper]
│   │   │
│   │   ├── styles/                     [Global styles]
│   │   │   ├── index.css               [Global imports]
│   │   │   ├── variables.css           [CSS variables]
│   │   │   ├── animations.css          [Keyframes]
│   │   │   └── responsive.css          [Media queries]
│   │   │
│   │   ├── assets/                     [Static files]
│   │   │   ├── images/
│   │   │   │   ├── projects/
│   │   │   │   ├── icons/
│   │   │   │   └── avatars/
│   │   │   ├── videos/
│   │   │   └── fonts/
│   │   │
│   │   ├── App.jsx                     [Root component]
│   │   ├── App.css
│   │   ├── main.jsx                    [Entry point]
│   │   └── constants.js                [App constants]
│   │
│   ├── tests/                          [Frontend tests]
│   │   ├── components/
│   │   ├── hooks/
│   │   └── integration/
│   │
│   ├── .env.example                    [Template env vars]
│   ├── .env.local                      [Local secrets - gitignored]
│   ├── .eslintrc.json                  [ESLint config]
│   ├── .prettierrc                     [Prettier config]
│   ├── package.json                    [Dependencies]
│   ├── vite.config.js                  [Vite bundler config]
│   ├── postcss.config.js               [PostCSS config]
│   ├── tailwind.config.js              [Tailwind config]
│   └── vitest.config.js                [Vitest config]
│
├── 📁 server/                            [Backend Node.js]
│   ├── src/
│   │   ├── controllers/                 [Route handlers]
│   │   │   ├── projectController.js
│   │   │   ├── contactController.js
│   │   │   ├── authController.js       [If auth]
│   │   │   └── blogController.js
│   │   │
│   │   ├── models/                      [Mongoose schemas]
│   │   │   ├── Project.js              [Project schema]
│   │   │   ├── Contact.js              [Contact schema]
│   │   │   ├── BlogPost.js             [Blog schema]
│   │   │   └── User.js                 [If auth]
│   │   │
│   │   ├── routes/                      [Express routes]
│   │   │   ├── projectRoutes.js        [GET, POST, PATCH, DELETE]
│   │   │   ├── contactRoutes.js        [POST, GET admin]
│   │   │   ├── blogRoutes.js           [Blog routes]
│   │   │   ├── authRoutes.js           [If auth]
│   │   │   └── index.js                [Aggregate routes]
│   │   │
│   │   ├── middleware/                  [Express middleware]
│   │   │   ├── auth.js                 [JWT verification]
│   │   │   ├── validation.js           [Input validation]
│   │   │   ├── errorHandler.js         [Error handling]
│   │   │   ├── cors.js                 [CORS config]
│   │   │   └── logging.js              [Request logging]
│   │   │
│   │   ├── services/                    [Business logic]
│   │   │   ├── projectService.js       [Project logic]
│   │   │   ├── contactService.js       [Contact logic]
│   │   │   ├── emailService.js         [Nodemailer]
│   │   │   ├── storageService.js       [File uploads - S3]
│   │   │   └── cacheService.js         [Redis cache]
│   │   │
│   │   ├── utils/                       [Helpers]
│   │   │   ├── validators.js           [Joi validation rules]
│   │   │   ├── formatters.js           [Data formatting]
│   │   │   ├── errorHandling.js        [Custom errors]
│   │   │   ├── logger.js               [Winston logger]
│   │   │   └── constants.js            [App constants]
│   │   │
│   │   ├── config/                      [Configuration]
│   │   │   ├── database.js             [MongoDB connection]
│   │   │   ├── environment.js          [Validation env vars]
│   │   │   ├── redis.js                [Redis setup]
│   │   │   └── cors.js                 [CORS whitelist]
│   │   │
│   │   ├── seeders/                     [Database seeding]
│   │   │   ├── projectSeeder.js        [Initial projects]
│   │   │   └── index.js                [Seed orchestration]
│   │   │
│   │   ├── app.js                       [Express setup]
│   │   └── server.js                    [Entry point]
│   │
│   ├── tests/                           [Backend tests]
│   │   ├── unit/
│   │   │   └── controllers.test.js
│   │   │   └── services.test.js
│   │   │
│   │   ├── integration/
│   │   │   └── api.test.js
│   │   │   └── auth.test.js
│   │   │
│   │   └── fixtures/                    [Test data]
│   │
│   ├── logs/                            [Log files]
│   │   ├── error.log
│   │   └── combined.log
│   │
│   ├── .env.example
│   ├── .env.local
│   ├── .eslintrc.json
│   ├── .prettierrc
│   ├── package.json
│   ├── jest.config.js
│   └── nodemon.json                    [Dev auto-reload]
│
├── 📁 docker/                            [Docker config]
│   ├── Dockerfile                       [Production image]
│   ├── Dockerfile.prod
│   ├── Dockerfile.dev
│   └── .dockerignore
│
├── 📁 docs/                              [Documentation]
│   ├── API.md                           [API documentation]
│   ├── ARCHITECTURE.md                  [System design]
│   ├── SETUP.md                         [Setup guide]
│   ├── CONTRIBUTING.md                  [Contribution guide]
│   └── DEVELOP.md                       [Development guide]
│
├── 📁 .github/                           [GitHub config]
│   └── workflows/
│       ├── ci.yml                       [CI/CD pipeline]
│       └── deploy.yml                   [Deploy pipeline]
│
├── docker-compose.yml                   [Local environment]
├── docker-compose.prod.yml              [Production setup]
├── .gitignore                           [Git exclusions]
├── .env.example                         [Template env vars]
├── README.md                            [Project overview]
├── LICENSE                              [MIT or chosen]
│
└── package.json                         [Monorepo config]
    (Workspaces: ["client", "server"])
```

---

## 🔄 DATA FLOW DIAGRAM

```
┌─────────────────────────────────────────────────────────────┐
│                  USER INTERACTION (Frontend)                │
└────────────────┬──────────────────────────────────────────┘
                 │
            ┌────▼────┐
            │ User      │
            │ Event     │
            │ (click)   │
            └────┬─────┘
                 │
        ┌────────▼────────┐
        │  React          │
        │ Component       │
        │ Handler         │
        └────────┬────────┘
                 │
       ┌─────────▼──────────┐
       │  Axios API Call    │
       │  (HTTP request)    │
       └─────────┬──────────┘
                 │
        ┌────────▼──────────┐
        │   Network Layer   │
        │   HTTP/HTTPS      │
        └────────┬──────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Express Server              │
        │   Receives Request            │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Middleware Pipeline         │
        │   ├─ CORS check              │
        │   ├─ Body parser             │
        │   ├─ Validation              │
        │   └─ Rate limit              │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Route Matched               │
        │   Controller Called           │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Business Logic              │
        │   Service/Middleware          │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Database Query              │
        │   MongoDB Find/Insert/Update  │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Mongoose Schema             │
        │   Validation & Transformation │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   MongoDB Collection          │
        │   Read/Write Data             │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Data Retrieved              │
        │   Back to Controller          │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Format Response             │
        │   JSON serialization          │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Send HTTP Response          │
        │   Status 200 + Data           │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Network Layer               │
        │   HTTP Response               │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Axios Receives Response     │
        │   Success/Error handling      │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   React State Update          │
        │   setState / dispatch         │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   Component Re-renders        │
        │   With new Data               │
        └────────┬─────────────────────┘
                 │
        ┌────────▼──────────────────────┐
        │   DOM Updated                 │
        │   Displayed to User           │
        └───────────────────────────────┘
```

---

## 📊 REQUEST FLOW CHART

```
                    FRONTEND REQUEST
                          │
                    ┌─────▼─────┐
                    │   Form    │
                    │ Submission│
                    └─────┬─────┘
                          │
                    ┌─────▼─────────────┐
                    │ Input Validation  │
                    │ (Client-side)     │
                    └─────┬─────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Prepare Request    │
                    │ Body/Headers       │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Send via Axios    │
                    │ POST /api/contact │
                    └─────┬──────────────┘
                          │
        ┌─────────────────┘
        │
        │         NETWORK TRANSMISSION (HTTPS)
        │
        └─────────────────┐
                          │
                    ┌─────▼──────────────┐
                    │ Express Receives  │
                    │ Request           │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ CORS Check        │
                    │ Origin valid?     │
                    └─────┬──────────────┘
                    No=401│    Yes
                    Error │
                          │
                    ┌─────▼──────────────┐
                    │ Body Parser       │
                    │ Parse JSON        │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Rate Limiter      │
                    │ IP Threshold OK?  │
                    └─────┬──────────────┘
                    No=429│    Yes
                    TooMany│
                          │
                    ┌─────▼──────────────┐
                    │ Joi Validation    │
                    │ Schema Check      │
                    └─────┬──────────────┘
                    No=400│    Yes
                    BadReq│
                          │
                    ┌─────▼──────────────┐
                    │ Sanitization      │
                    │ Clean inputs      │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Route Matching    │
                    │ /api/contact      │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Controller Called │
                    │ createContact()   │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Business Logic    │
                    │ contactService    │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Create Document   │
                    │ new Contact()     │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ DB Insert         │
                    │ MongoDB.save()    │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Send Email        │
                    │ Nodemailer        │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Format Response   │
                    │ JSON 201          │
                    └─────┬──────────────┘
                          │
        ┌─────────────────┘
        │
        │         NETWORK TRANSMISSION (HTTPS)
        │
        └─────────────────┐
                          │
                    ┌─────▼──────────────┐
                    │ Axios Receives    │
                    │ Response 201      │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Success Handler   │
                    │ .then()           │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Update React      │
                    │ State             │
                    └─────┬──────────────┘
                          │
                    ┌─────▼──────────────┐
                    │ Display Message   │
                    │ "Message sent ✅" │
                    └───────────────────┘
```

---

## 🎯 COMPONENT HIERARCHY

```
App
├── Header
│   ├── Logo
│   ├── Navigation
│   │   ├── NavLink (Home)
│   │   ├── NavLink (About)
│   │   ├── NavLink (Skills)
│   │   ├── NavLink (Projects)
│   │   ├── NavLink (Blog)
│   │   ├── NavLink (Contact)
│   │   └── Button (Download CV)
│   └── MobileMenu
│
├── main
│   ├── Hero
│   │   ├── Title
│   │   ├── Subtitle
│   │   ├── CTAButton
│   │   ├── ScrollIndicator
│   │   └── BackgroundAnimation
│   │
│   ├── About
│   │   ├── ProfileImage
│   │   ├── Biography
│   │   ├── Skills
│   │   │   ├── SkillBadge (Clean Code)
│   │   │   ├── SkillBadge (Performance)
│   │   │   ├── SkillBadge (Security)
│   │   │   └── SkillBadge (Testing)
│   │   └── CTAButton
│   │
│   ├── Skills
│   │   ├── SkillCategory (Frontend)
│   │   │   ├── Tech (React)
│   │   │   ├── Tech (JavaScript)
│   │   │   ├── Tech (Tailwind)
│   │   │   └── Tech (Jest)
│   │   │
│   │   ├── SkillCategory (Backend)
│   │   │   ├── Tech (Node.js)
│   │   │   ├── Tech (Express)
│   │   │   ├── Tech (JWT)
│   │   │   └── Tech (Security)
│   │   │
│   │   ├── SkillCategory (Database)
│   │   │   ├── Tech (MongoDB)
│   │   │   ├── Tech (Mongoose)
│   │   │   ├── Tech (Aggregation)
│   │   │   └── Tech (Indexing)
│   │   │
│   │   ├── SkillCategory (DevOps)
│   │   │   ├── Tech (Docker)
│   │   │   ├── Tech (CI/CD)
│   │   │   ├── Tech (Monitoring)
│   │   │   └── Tech (AWS)
│   │   │
│   │   └── TechBadges
│   │       ├── BadgeT (React)
│   │       ├── Badge (Node.js)
│   │       ├── Badge (MongoDB)
│   │       └── Badge (More)
│   │
│   ├── Projects
│   │   ├── FilterButtons
│   │   │   ├── Button (All)
│   │   │   ├── Button (Full-Stack)
│   │   │   ├── Button (Frontend)
│   │   │   └── Button (Tools)
│   │   │
│   │   └── ProjectGrid
│   │       ├── ProjectCard
│   │       │   ├── ProjectImage
│   │       │   ├── ProjectTitle
│   │       │   ├── ProjectDescription
│   │       │   ├── TechBadges
│   │       │   ├── LiveLink
│   │       │   └── GithubLink
│   │       │
│   │       ├── ProjectCard (...)
│   │       ├── ProjectCard (...)
│   │       └── ProjectCard (...)
│   │
│   ├── Contact
│   │   └── ContactForm
│   │       ├── NameInput
│   │       ├── EmailInput
│   │       ├── SubjectSelect
│   │       ├── MessageTextarea
│   │       ├── SubmitButton
│   │       ├── LoadingState
│   │       ├── SuccessMessage
│   │       └── ErrorMessage
│   │
│   └── Footer
│       ├── Copyright
│       ├── QuickLinks
│       │   ├── Link (Privacy)
│       │   ├── Link (Terms)
│       │   └── Link (Sitemap)
│       │
│       └── SocialIcons
│           ├── Link (GitHub)
│           ├── Link (LinkedIn)
│           ├── Link (Twitter)
│           └── Link (Email)
```

---

## 🔄 STATE MANAGEMENT FLOW

```
Global State (Context API)
│
├── ThemeContext
│   └── isDarkMode (boolean)
│       └── Used by: Header, Footer, All Components
│
├── NavContext
│   └── activeNav (string)
│       └── Used by: Navigation, Scroll-to-section
│
└── Local Component States
    │
    ├── HomePage (Contact Form)
    │   ├── formData (object)
    │   ├── loading (boolean)
    │   └── feedback (error/success message)
    │
    ├── Projects (Filters)
    │   ├── selectedFilter (string)
    │   └── filteredProjects (array)
    │
    └── Header (Mobile Menu)
        └── isMobileMenuOpen (boolean)
```

---

## 🗄️ DATABASE SCHEMA RELATIONSHIPS

```
MongoDB Collections
│
├── projects
│   ├── _id (ObjectId)
│   ├── title (String)
│   ├── description (String)
│   ├── technologies (Array[String])
│   ├── liveLink (String)
│   ├── githubLink (String)
│   ├── image (String)
│   ├── featured (Boolean)
│   ├── category (String)
│   ├── order (Number)
│   ├── createdAt (Date)
│   └── updatedAt (Date)
│
├── contacts
│   ├── _id (ObjectId)
│   ├── name (String)
│   ├── email (String)
│   ├── subject (String)
│   ├── message (String)
│   ├── read (Boolean)
│   ├── archived (Boolean)
│   ├── createdAt (Date)
│   └── updatedAt (Date)
│
└── blogposts
    ├── _id (ObjectId)
    ├── title (String)
    ├── slug (String)
    ├── excerpt (String)
    ├── content (String)
    ├── author (String)
    ├── image (String)
    ├── tags (Array[String])
    ├── category (String)
    ├── published (Boolean)
    ├── views (Number)
    ├── createdAt (Date)
    └── updatedAt (Date)
```

---

## 🔐 SECURITY LAYERS

```
┌─────────────────────────────────────────┐
│   User Browser                          │
│   - CSP (Content Security Policy)       │
│   - HTTPS Only                          │
│   - XSS Protection (React escape)       │
└──────────────┬──────────────────────────┘
               │
        ┌──────▼──────────┐
        │  Network Layer  │
        │  - HTTPS/TLS    │
        │  - Encryption   │
        └──────┬──────────┘
               │
┌──────────────▼────────────────────────┐
│   Express Server Middleware           │
│   CORS
 - Headers                │
│   - Rate Limiting       │
│   - Body Parser         │
│   - Helmet.js           │
│   - Logger             │
└──────────────┬──────────────┐
               │              │
        ┌──────▼──────────┐   │
        │ Input Layer    │   │
        │ - Validation   │   │
        │ - Sanitization │   │
        │ - Type coercion│   │
        └──────┬──────────┘   │
               │              │
        ┌──────▼──────────┐   │
        │Business Logic   │   │
        │ Services        │   │
        └──────┬──────────┘   │
               │              │
        ┌──────▼──────────────▼──┐
        │  Database              │
        │  - MongoDB indexes     │
        │  - Mongoose validation │
        │  - Access control      │
        │  - Encryption at rest  │
        └───────────────────────┘
```

---

Ces diagrammes illustrent l'architecture complète du portfolio MERN.

**Prochaine étape:** Implémentez progressivement chaque section! 🚀

---

_Architecture Diagrams v1.0 - Février 2024_
