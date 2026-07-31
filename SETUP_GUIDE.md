# 🚀 GUIDE SETUP & INSTALLATION - PORTFOLIO MERN

## 📋 PRÉ-REQUIS

Avant de commencer, assurez-vous que vous avez installé:

- **Node.js 18+** (LTS recommandé)
- **npm 9+** ou **yarn 3+**
- **Git**
- **MongoDB Community** (local ou cloud MongoDB Atlas)
- **VS Code** avec extensions recommandées

---

## 1️⃣ INITIALISATION DU PROJET (Monorepo Yarn Workspaces)

### Étape 1 : Créer la structure de base

```bash
# Créer le dossier racine
mkdir portfolio-mern && cd portfolio-mern

# Initialiser Git
git init

# Initialiser package.json racine
yarn init -y
```

### Étape 2 : Configurer Workspaces

Éditez **package.json** racine:

```json
{
  "name": "portfolio-mern",
  "version": "1.0.0",
  "description": "Portfolio Full-Stack MERN Developer",
  "private": true,
  "license": "MIT",
  "workspaces": ["client", "server"],
  "scripts": {
    "dev": "concurrently \"yarn workspace client dev\" \"yarn workspace server dev\"",
    "build": "yarn workspace client build && yarn workspace server build",
    "test": "yarn workspace client test && yarn workspace server test",
    "test:e2e": "yarn workspace client test:e2e",
    "lint": "yarn workspace client lint && yarn workspace server lint",
    "format": "yarn workspace client format && yarn workspace server format",
    "docker:up": "docker-compose up -d",
    "docker:down": "docker-compose down",
    "docker:logs": "docker-compose logs -f",
    "clean": "rm -rf node_modules server/node_modules client/node_modules"
  },
  "devDependencies": {
    "concurrently": "^8.0.0"
  }
}
```

---

## 2️⃣ SETUP CLIENT (React + Vite)

### Créer l'app React (Vite - plus rapide que CRA)

```bash
# Créer client avec Vite
yarn create vite client --template react

cd client

# Installer dépendances
yarn install

# Revenir à la racine
cd ..
```

### Installer dépendances principales du client

```bash
cd client

yarn add axios react-router-dom react-query
yarn add -D tailwindcss postcss autoprefixer
yarn add -D eslint eslint-config-prettier prettier
yarn add -D jest @testing-library/react @testing-library/jest-dom vitest

# Initialiser Tailwind
npx tailwindcss init -p

cd ..
```

### Configurer Tailwind CSS

**client/tailwind.config.js** :

```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#00D9FF",
        secondary: "#FF6B00",
        dark: "#0F1419",
        darkGray: "#1A1F2E",
      },
      fontFamily: {
        sans: ["Inter", "system-ui"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
```

**client/postcss.config.js** :

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

### Structure des dossiers Client

```bash
cd client/src

mkdir -p components/{common,sections,projects}
mkdir -p pages
mkdir -p hooks
mkdir -p context
mkdir -p services/api
mkdir -p styles
mkdir -p assets/{images,icons,videos}

ls -la  # Vérifier la structure
cd ../..
```

---

## 3️⃣ SETUP SERVER (Node.js + Express)

### Créer le dossier server

```bash
mkdir server && cd server

# Initialiser package.json
yarn init -y
```

### Package.json du serveur

```json
{
  "name": "portfolio-server",
  "version": "1.0.0",
  "description": "Backend portfolio MERN",
  "main": "src/server.js",
  "type": "module",
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js",
    "test": "jest --detectOpenHandles",
    "test:watch": "jest --watch",
    "lint": "eslint src/",
    "format": "prettier --write src/",
    "seed": "node src/seeders/index.js"
  },
  "devDependencies": {
    "eslint": "^8.0.0",
    "eslint-config-airbnb-base": "^15.0.0",
    "jest": "^29.0.0",
    "nodemon": "^3.0.0",
    "prettier": "^3.0.0",
    "supertest": "^6.3.3"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.0.0",
    "dotenv": "^16.0.3",
    "cors": "^2.8.5",
    "helmet": "^7.0.0",
    "express-rate-limit": "^6.7.0",
    "axios": "^1.4.0",
    "nodemailer": "^6.9.1",
    "joi": "^17.9.2",
    "jsonwebtoken": "^9.0.0",
    "bcryptjs": "^2.4.3",
    "winston": "^3.8.2",
    "redis": "^4.6.5"
  }
}
```

### Installer dépendances serveur

```bash
yarn install
```

### Structure dossiers serveur

```bash
mkdir -p src/{controllers,models,routes,middleware,services,utils,config,seeders}
mkdir -p tests/{unit,integration,fixtures}

touch src/server.js src/app.js .env.example .env.local
```

### Vérifier la structure racine

```bash
cd ..
tree -L 2  # Ou: find . -maxdepth 2 -type d
```

---

## 4️⃣ CONFIGURATION ENVIRONNEMENT

### Fichier racine **.env.example**

```env
# Frontend
VITE_API_URL=http://localhost:3001

# Backend
PORT=3001
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/portfolio
MONGODB_URI_PROD=mongodb+srv://user:pass@cluster.mongodb.net/portfolio?retryWrites=true

# JWT
JWT_SECRET=your_super_secret_key_change_this_in_prod
JWT_REFRESH_EXPIRY=7d
JWT_ACCESS_EXPIRY=15m

# Email (Nodemailer)
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
EMAIL_FROM=noreply@portfolio.com

# Redis (optionnel)
REDIS_URL=redis://localhost:6379

# AWS S3 (optionnel, pour upload fichiers)
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_S3_BUCKET=portfolio-uploads

# Google Analytics
VITE_GOOGLE_ANALYTICS_ID=UA-XXXXXXXXX-X
```

### Copier pour dev local

```bash
cp .env.example .env.local

# Éditer .env.local avec vos vrais secrets
nano .env.local  # ou code .env.local
```

---

## 5️⃣ MONGODB SETUP

### Option A : MongoDB Locale

```bash
# macOS avec Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Ubuntu/Debian
sudo apt-get install -y mongodb-org
sudo systemctl start mongod

# Vérifier connexion
mongosh  # ou mongo
```

### Option B : MongoDB Atlas (Cloud - Recommandé)

1. Visiter https://www.mongodb.com/cloud/atlas
2. Créer un compte gratuit
3. Créer un cluster (free tier)
4. Générer connection string
5. Modifier **.env.local** :
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
   ```

---

## 6️⃣ SETUP DOCKER (Optionnel mais Recommandé)

### Créer **docker-compose.yml** (racine)

```yaml
version: "3.8"

services:
  mongodb:
    image: mongo:7-alpine
    container_name: portfolio_mongodb
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db
    environment:
      MONGO_INITDB_DATABASE: portfolio
    networks:
      - portfolio-network

  redis:
    image: redis:7-alpine
    container_name: portfolio_redis
    ports:
      - "6379:6379"
    networks:
      - portfolio-network

  backend:
    build:
      context: ./server
      dockerfile: Dockerfile
    container_name: portfolio_backend
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=development
      - MONGODB_URI=mongodb://mongodb:27017/portfolio
      - REDIS_URL=redis://redis:6379
    depends_on:
      - mongodb
      - redis
    volumes:
      - ./server/src:/app/src
    networks:
      - portfolio-network

  frontend:
    build:
      context: ./client
      dockerfile: Dockerfile.dev
    container_name: portfolio_frontend
    ports:
      - "5173:5173"
    environment:
      - VITE_API_URL=http://localhost:3001
    volumes:
      - ./client/src:/app/src
    networks:
      - portfolio-network

volumes:
  mongodb_data:

networks:
  portfolio-network:
    driver: bridge
```

### Créer **server/Dockerfile**

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN yarn install --frozen-lockfile

COPY src ./src

EXPOSE 3001

CMD ["yarn", "start"]
```

### Créer **client/Dockerfile.dev**

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN yarn install

COPY . .

EXPOSE 5173

CMD ["yarn", "dev", "--host"]
```

### Démarrer avec Docker

```bash
docker-compose up -d

# Vérifier les logs
docker-compose logs -f

# Arrêter
docker-compose down
```

---

## 7️⃣ INITIALISER GIT

### .gitignore (racine)

```
# Dependencies
node_modules/
/.pnp
.pnp.js

# Testing
/coverage

# Production build
/client/dist
/server/build

# Environment
.env
.env.local
.env.*.local

# Misc
.DS_Store
.vscode/
.idea/
*.log
npm-debug.log*
yarn-error.log*

# Docker
docker_push.sh
.dockerignore
```

### Initialiser repo

```bash
git add .
git commit -m "Initial commit: portfolio MERN setup"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio-mern.git
git push -u origin main
```

---

## 8️⃣ DÉMARRER LE PROJET

### Terminal 1 : Base de données (si local)

```bash
# MongoDB
mongod

# Ou avec Docker
docker-compose up -d mongodb
```

### Terminal 2 : Développement complet

```bash
# Depuis la racine
yarn dev

# Cela démarre client ET server en parallèle
```

**Ou séparément :**

```bash
# Terminal 2 : Server
cd server && yarn dev

# Terminal 3 : Client
cd client && yarn dev
```

---

## 9️⃣ RÉSULTATS ATTENDUS

```
Frontend: http://localhost:5173
Backend API: http://localhost:3001
MongoDB: mongodb://localhost:27017/portfolio
```

Vérifier les accès:

```bash
# Frontend
curl http://localhost:5173

# Backend health check
curl http://localhost:3001/health

# MongoDB
mongosh mongodb://localhost:27017/portfolio
```

---

## 🔟 SETUP GITHUB ACTIONS (CI/CD)

### Créer **.github/workflows/ci.yml**

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest

    services:
      mongodb:
        image: mongo:7
        options: >-
          --health-cmd mongosh
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 27017:27017

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"
          cache: "yarn"

      - name: Install dependencies
        run: yarn install

      - name: Run linting
        run: yarn lint

      - name: Run tests
        run: yarn test

      - name: Build applications
        run: yarn build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'

    steps:
      - uses: actions/checkout@v3

      - name: Deploy to Vercel (Frontend)
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: ./client

      - name: Deploy to Heroku (Backend)
        uses: akhileshns/heroku-deploy@v3.12.13
        with:
          heroku_api_key: ${{ secrets.HEROKU_API_KEY }}
          heroku_app_name: ${{ secrets.HEROKU_APP_NAME }}
          heroku_email: ${{ secrets.HEROKU_EMAIL }}
          appdir: "./server"
```

---

## 1️⃣1️⃣ ÉTAPES SUIVANTES

1. ✅ Créer composants React (voir COMPOSANTS.md)
2. ✅ Créer modèles Mongoose
3. ✅ Implémenter routes Express
4. ✅ Ajouter tests (Jest, Cypress)
5. ✅ Configurer linting (ESLint, Prettier)
6. ✅ Mettre en place ci/cd
7. ✅ Staging et production deployment
8. ✅ Monitorning (Sentry, DataDog)

---

## 🆘 TROUBLESHOOTING

### Port déjà en utilisation

```bash
# Port 3001 (backend)
lsof -i :3001
kill -9 <PID>

# Port 5173 (frontend)
lsof -i :5173
kill -9 <PID>

# ou modifier .env et vite.config.js
```

### MongoDB connexion refuse

```bash
# Vérifier MongoDB running
mongosh

# Ou vérifier Docker
docker ps | grep mongodb
docker-compose logs mongodb
```

### yarn workspace problèmes

```bash
# Nettoyer cache
yarn cache clean
rm -rf node_modules

# Réinstaller
yarn install

# Rébuild
yarn workspaces run build
```

### Port 27017 déjà en utilisation

```bash
# MongoDB port conflict
docker-compose down
# ou
kill $(lsof -t -i:27017)
```

---

## 📚 RESSOURCES

- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)
- [Express Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Jest Testing](https://jestjs.io/)

---

**Vous êtes prêt à démarrer! 🚀**

Pour la prochaine étape, consultez **COMPOSANTS.md** pour les patterns React recommandés.
