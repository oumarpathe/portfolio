# ⚙️ EXEMPLES CODE BACKEND - SERVER/API

## 📁 Structure Répertoire Serveur

```
server/
├── src/
│   ├── app.js                 # Express app configuration
│   ├── server.js              # Entry point
│   │
│   ├── config/
│   │   ├── database.js        # MongoDB connection
│   │   ├── environment.js     # Validate env vars
│   │   └── cors.js            # CORS setup
│   │
│   ├── models/
│   │   ├── Project.js
│   │   ├── BlogPost.js
│   │   ├── Contact.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── projectRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── blogRoutes.js
│   │   └── index.js
│   │
│   ├── controllers/
│   │   ├── projectController.js
│   │   ├── contactController.js
│   │   └── blogController.js
│   │
│   ├── middleware/
│   │   ├── auth.js            # JWT verification
│   │   ├── validation.js
│   │   ├── errorHandler.js
│   │   └── cors.js
│   │
│   ├── services/
│   │   ├── projectService.js
│   │   ├── emailService.js
│   │   └── cache.js
│   │
│   └── utils/
│       ├── validators.js
│       ├── logger.js
│       └── errors.js
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── fixtures/
│
├── .env.example
├── .env.local
├── package.json
├── server.js
├── jest.config.js
└── .eslintrc.json
```

---

## 📝 EXEMPLES DE CODE BACKEND

### 1. Configuration (src/config/)

#### database.js

```javascript
import mongoose from "mongoose";
import logger from "../utils/logger.js";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    logger.info(`MongoDB connectée: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    logger.error(`Erreur connexion MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
```

#### environment.js

```javascript
const requiredEnvVars = [
  "MONGODB_URI",
  "PORT",
  "JWT_SECRET",
  "EMAIL_USER",
  "EMAIL_PASSWORD",
];

export const validateEnvironment = () => {
  const missing = requiredEnvVars.filter((varName) => !process.env[varName]);

  if (missing.length > 0) {
    throw new Error(
      `Variables d'environnement manquantes: ${missing.join(", ")}`,
    );
  }
};
```

---

### 2. Modèles (src/models/)

#### Project.js

```javascript
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Titre requis"],
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: true,
      maxlength: 500,
    },
    fullDescription: {
      type: String,
      maxlength: 2000,
    },
    image: {
      type: String, // URL ou path
      default: null,
    },
    technologies: {
      type: [String],
      default: [],
    },
    liveLink: {
      type: String,
      default: null,
    },
    githubLink: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["fullstack", "frontend", "backend", "tools", "other"],
      default: "fullstack",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 999,
    },
  },
  {
    timestamps: true,
  },
);

// Index pour recherche
projectSchema.index({ title: "text", description: "text" });

// Middleware pre-save
projectSchema.pre("save", function (next) {
  console.log(`Saving project: ${this.title}`);
  next();
});

const Project = mongoose.model("Project", projectSchema);

export default Project;
```

#### Contact.js

```javascript
import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Nom obligatoire"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email obligatoire"],
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, "Email invalide"],
    },
    subject: {
      type: String,
      enum: ["Opportunité emploi", "Freelance", "Mentorat", "Autre"],
      default: "Autre",
    },
    message: {
      type: String,
      required: [true, "Message obligatoire"],
      minlength: 10,
      maxlength: 5000,
    },
    read: {
      type: Boolean,
      default: false,
    },
    archived: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const Contact = mongoose.model("Contact", contactSchema);

export default Contact;
```

#### BlogPost.js

```javascript
import mongoose from "mongoose";

const blogPostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    excerpt: {
      type: String,
      required: true,
      maxlength: 200,
    },
    content: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      default: "Admin",
    },
    image: String,
    tags: [String],
    category: {
      type: String,
      enum: [
        "React",
        "Node.js",
        "MongoDB",
        "DevOps",
        "Security",
        "Performance",
      ],
    },
    published: {
      type: Boolean,
      default: false,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

// Auto-generate slug
blogPostSchema.pre("save", function (next) {
  if (!this.slug) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^\w-]/g, "")
      .replace(/--+/g, "-");
  }
  next();
});

const BlogPost = mongoose.model("BlogPost", blogPostSchema);

export default BlogPost;
```

---

### 3. Controllers (src/controllers/)

#### projectController.js

```javascript
import Project from "../models/Project.js";
import logger from "../utils/logger.js";

// GET all projects
export const getAllProjects = async (req, res, next) => {
  try {
    const { featured } = req.query;

    const query = {};
    if (featured) query.featured = true;

    const projects = await Project.find(query).sort({ order: 1 });

    res.json({
      success: true,
      data: projects,
      count: projects.length,
    });
  } catch (error) {
    next(error);
  }
};

// GET single project
export const getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Projet non trouvé",
      });
    }

    res.json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// CREATE project (Admin only)
export const createProject = async (req, res, next) => {
  try {
    const { title, description, technologies, githubLink, liveLink } = req.body;

    const project = new Project({
      title,
      description,
      technologies,
      githubLink,
      liveLink,
    });

    await project.save();

    logger.info(`Nouveau projet créé: ${project.title}`);

    res.status(201).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE project
export const updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    const project = await Project.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Projet non trouvé",
      });
    }

    res.json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE project
export const deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    const project = await Project.findByIdAndDelete(id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Projet non trouvé",
      });
    }

    logger.info(`Projet supprimé: ${project.title}`);

    res.json({
      success: true,
      message: "Projet supprimé avec succès",
    });
  } catch (error) {
    next(error);
  }
};
```

#### contactController.js

```javascript
import Contact from "../models/Contact.js";
import { sendEmail } from "../services/emailService.js";
import logger from "../utils/logger.js";

// CREATE contact message
export const createContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    // Valider les données
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Donnéesmanquantes",
      });
    }

    // Créer le document contact
    const contact = new Contact({
      name,
      email,
      subject,
      message,
    });

    await contact.save();

    // Envoyer email de confirmation
    try {
      await sendEmail({
        to: email,
        subject: "Message reçu - Portfolio",
        text: `Merci ${name}, je vais vous répondre rapidement!`,
      });

      // Envoyer email au propriétaire
      await sendEmail({
        to: process.env.EMAIL_USER,
        subject: `Nouveau message de ${name}`,
        text: message,
      });
    } catch (emailError) {
      logger.error(`Erreur envoi email: ${emailError}`);
      // Ne pas échouer si email échoue
    }

    logger.info(`Nouveau message contact: ${name} (${email})`);

    res.status(201).json({
      success: true,
      message: "Message envoyé avec succès",
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

// GET all messages (Admin)
export const getContacts = async (req, res, next) => {
  try {
    const { unread } = req.query;

    const query = {};
    if (unread === "true") query.read = false;

    const contacts = await Contact.find(query).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: contacts,
      count: contacts.length,
    });
  } catch (error) {
    next(error);
  }
};

// MARK as read
export const markAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;

    const contact = await Contact.findByIdAndUpdate(
      id,
      { read: true },
      { new: true },
    );

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Message non trouvé",
      });
    }

    res.json({
      success: true,
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE message
export const deleteContact = async (req, res, next) => {
  try {
    const { id } = req.params;

    await Contact.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Message supprimé",
    });
  } catch (error) {
    next(error);
  }
};
```

---

### 4. Routes (src/routes/)

#### projectRoutes.js

```javascript
import express from "express";
import * as projectController from "../controllers/projectController.js";

const router = express.Router();

// Public routes
router.get("/", projectController.getAllProjects);
router.get("/:id", projectController.getProjectById);

// Admin routes (avec auth middleware en pratique)
router.post("/", projectController.createProject);
router.patch("/:id", projectController.updateProject);
router.delete("/:id", projectController.deleteProject);

export default router;
```

#### contactRoutes.js

```javascript
import express from "express";
import { validate } from "../middleware/validation.js";
import * as contactController from "../controllers/contactController.js";
import { contactValidationRules } from "../utils/validators.js";

const router = express.Router();

// Public
router.post(
  "/",
  contactValidationRules(),
  validate,
  contactController.createContact,
);

// Admin
router.get("/", contactController.getContacts);
router.patch("/:id/read", contactController.markAsRead);
router.delete("/:id", contactController.deleteContact);

export default router;
```

#### index.js (Routes aggregation)

```javascript
import projectRoutes from "./projectRoutes.js";
import contactRoutes from "./contactRoutes.js";
import blogRoutes from "./blogRoutes.js";

export const setupRoutes = (app) => {
  app.use("/api/projects", projectRoutes);
  app.use("/api/contact", contactRoutes);
  app.use("/api/blog", blogRoutes);

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({
      success: true,
      message: "API is running",
      timestamp: new Date().toISOString(),
    });
  });
};
```

---

### 5. Services (src/services/)

#### emailService.js

```javascript
import nodemailer from "nodemailer";
import logger from "../utils/logger.js";

// Configurer transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to,
      subject,
      text,
      html: html || text,
    };

    const info = await transporter.sendMail(mailOptions);
    logger.info(`Email envoyé à ${to}: ${info.messageId}`);
    return info;
  } catch (error) {
    logger.error(`Erreur envoi email: ${error.message}`);
    throw error;
  }
};

export const sendContactReplyEmail = async (contactEmail, reply) => {
  return sendEmail({
    to: contactEmail,
    subject: "Réponse à votre message",
    html: `
      <h2>Bonjour,</h2>
      <p>${reply}</p>
      <br>
      <p>Cordialement,<br>Portfolio Dev</p>
    `,
  });
};
```

#### cache.js (Redis optionnel)

```javascript
import redis from "redis";

const redisClient = redis.createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});

redisClient.connect();

export const getCache = async (key) => {
  try {
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Cache get error:", error);
    return null;
  }
};

export const setCache = async (key, value, ttl = 3600) => {
  try {
    await redisClient.setEx(key, ttl, JSON.stringify(value));
  } catch (error) {
    console.error("Cache set error:", error);
  }
};

export const clearCache = async (key) => {
  try {
    await redisClient.del(key);
  } catch (error) {
    console.error("Cache clear error:", error);
  }
};

export default redisClient;
```

---

### 6. Middleware (src/middleware/)

#### validation.js

```javascript
import { validationResult } from "express-validator";

export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map((err) => ({
        field: err.param,
        message: err.msg,
      })),
    });
  }

  next();
};
```

#### errorHandler.js

```javascript
import logger from "../utils/logger.js";

export const errorHandler = (err, req, res, next) => {
  logger.error(`${err.message} - ${req.originalUrl}`);

  // Mongoose validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Erreur validation",
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: "Valeur déjà existe",
    });
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      success: false,
      message: "Token invalide",
    });
  }

  // Default error
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Erreur serveur",
  });
};
```

---

### 7. Main App (src/app.js)

```javascript
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { setupRoutes } from "./routes/index.js";
import { errorHandler } from "./middleware/errorHandler.js";
import logger from "./utils/logger.js";

const app = express();

// Security middlewares
app.use(helmet());

// CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use("/api/", limiter);

// Body parsing
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// Logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.originalUrl}`);
  next();
});

// Routes
setupRoutes(app);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route non trouvée",
  });
});

// Error handler (doit être le dernier)
app.use(errorHandler);

export default app;
```

### 8. Server Entry Point (src/server.js)

```javascript
import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/database.js";
import { validateEnvironment } from "./config/environment.js";
import logger from "./utils/logger.js";

const PORT = process.env.PORT || 3001;

const startServer = async () => {
  try {
    // Valider variables environnement
    validateEnvironment();

    // Connecter MongoDB
    await connectDB();

    // Démarrer serveur
    app.listen(PORT, () => {
      logger.info(`🚀 Serveur démarré sur port ${PORT}`);
    });
  } catch (error) {
    logger.error(`Erreur démarrage: ${error.message}`);
    process.exit(1);
  }
};

startServer();
```

---

### 9. Validators (src/utils/validators.js)

```javascript
import { body } from "express-validator";

export const contactValidationRules = () => {
  return [
    body("name")
      .trim()
      .notEmpty()
      .withMessage("Nom requis")
      .isLength({ min: 2 })
      .withMessage("Nom minimum 2 caractères"),

    body("email").isEmail().withMessage("Email invalide").normalizeEmail(),

    body("message")
      .trim()
      .notEmpty()
      .withMessage("Message requis")
      .isLength({ min: 10, max: 5000 })
      .withMessage("Message entre 10 et 5000 caractères"),

    body("subject")
      .optional()
      .isIn(["Opportunité emploi", "Freelance", "Mentorat", "Autre"])
      .withMessage("Sujet invalide"),
  ];
};
```

---

### 10. Logger (src/utils/logger.js)

```javascript
import winston from "winston";

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json(),
  ),
  transports: [
    new winston.transports.File({ filename: "error.log", level: "error" }),
    new winston.transports.File({ filename: "combined.log" }),
  ],
});

if (process.env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: winston.format.simple(),
    }),
  );
}

export default logger;
```

---

## 🧪 TESTS EXEMPLE

### projectController.test.js

```javascript
import request from "supertest";
import app from "../app";
import Project from "../models/Project";

jest.mock("../models/Project");

describe("Project Controller", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("GET /api/projects", () => {
    it("doit retourner tous les projets", async () => {
      const mockProjects = [
        { _id: "1", title: "Project 1" },
        { _id: "2", title: "Project 2" },
      ];

      Project.find.mockResolvedValue(mockProjects);

      const res = await request(app).get("/api/projects");

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(2);
    });
  });

  describe("POST /api/projects", () => {
    it("doit créer un nouveau projet", async () => {
      const newProject = {
        title: "Test Project",
        description: "Test",
        githubLink: "https://github.com/test",
      };

      const savedProject = { _id: "3", ...newProject };
      Project.prototype.save = jest.fn().mockResolvedValue(savedProject);

      const res = await request(app).post("/api/projects").send(newProject);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
    });
  });
});
```

---

## ✅ CHECKLIST BACKEND

- [ ] Modèles Mongoose créés
- [ ] Routes Express définies
- [ ] Controllers implémentés
- [ ] Validation des données
- [ ] Error handling
- [ ] Logging configuré
- [ ] Email service fonctionnel
- [ ] Tests écrits (>80%)
- [ ] CORS configuré
- [ ] Rate limiting actif
- [ ] Environment secrets sécurisés
- [ ] Database indexée
- [ ] API documentée (Postman/Swagger)
- [ ] Performance optimisée
- [ ] Security headers (Helmet)

---

**C'est tout pour le backend! Adaptez selon vos besoins.** ✨
