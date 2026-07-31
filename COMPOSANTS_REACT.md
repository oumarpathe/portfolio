# ⚛️ COMPOSANTS REACT RECOMMANDÉS - CODE SNIPPETS

## 🏗️ STRUCTURE COMPOSANTS

Chaque composant suit ce pattern:

```jsx
// Imports
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types"; // optionnel

// Component
const ComponentName = ({ prop1, prop2 }) => {
  // State & Hooks
  const [state, setState] = useState(initialValue);

  // Effects
  useEffect(() => {
    // Side effects
  }, [dependencies]);

  // Handlers
  const handleAction = () => {
    // Logic
  };

  // Render
  return <div className="component">{/* JSX */}</div>;
};

// PropTypes (optionnel mais recommandé)
ComponentName.propTypes = {
  prop1: PropTypes.string.isRequired,
  prop2: PropTypes.number,
};

ComponentName.defaultProps = {
  prop2: 0,
};

export default ComponentName;
```

---

## 📌 COMPOSANTS COMMON

### 1. Header / Navigation

**src/components/common/Header.jsx**

```jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { label: "Accueil", href: "#home" },
    { label: "À Propos", href: "#about" },
    { label: "Compétences", href: "#skills" },
    { label: "Projets", href: "#projects" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="header sticky top-0 z-50 bg-dark border-b border-darkGray">
      <nav className="navbar max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="font-bold text-xl text-primary">
          YOURNAME
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-gray-300 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <button className="px-4 py-2 bg-primary text-dark rounded font-semibold hover:bg-secondary transition">
              Télécharger CV
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-primary"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? "✕" : "☰"}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <ul className="absolute top-16 left-0 right-0 bg-darkGray md:hidden flex flex-col gap-4 p-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-gray-300 hover:text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Header;
```

**Header.css**

```css
.header {
  backdrop-filter: blur(10px);
  background-color: rgba(15, 20, 25, 0.95);
}

@media (max-width: 768px) {
  .navbar {
    min-height: 60px;
  }
}
```

---

### 2. Footer

**src/components/common/Footer.jsx**

```jsx
import React from "react";

const Footer = () => {
  const links = {
    social: [
      { label: "GitHub", url: "https://github.com/yourprofile", icon: "🐙" },
      {
        label: "LinkedIn",
        url: "https://linkedin.com/yourprofile",
        icon: "💼",
      },
      { label: "Twitter", url: "https://twitter.com/yourhandle", icon: "🐦" },
      { label: "Email", url: "mailto:you@example.com", icon: "📧" },
    ],
    quick: [
      { label: "Politique de confidentialité", url: "/privacy" },
      { label: "Mentions légales", url: "/legal" },
      { label: "Sitemap", url: "/sitemap" },
    ],
  };

  return (
    <footer className="bg-darkGray text-gray-300 py-12 border-t border-dark">
      <div className="max-w-6xl mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold mb-4">Portfolio</h3>
            <p className="text-sm">
              Développeur Full-Stack MERN créatif. Passion pour le code propre
              et les expériences web performantes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Liens Rapides</h3>
            <ul className="space-y-2 text-sm">
              {links.quick.map((link) => (
                <li key={link.label}>
                  <a href={link.url} className="hover:text-primary transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-bold mb-4">Me Suivre</h3>
            <div className="flex gap-4">
              {links.social.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  title={link.label}
                  className="text-xl hover:text-primary transition"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; 2024 Votre Nom. Tous droits réservés.</p>
          <p>Fait avec ❤️ en React + Node.js + MongoDB</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
```

---

## 📑 COMPOSANTS SECTIONS

### 3. Hero Section

**src/components/sections/Hero.jsx**

```jsx
import React, { useEffect, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleScroll = () => {
    const projectsSection = document.getElementById("projects");
    projectsSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="hero min-h-screen bg-dark flex items-center justify-center relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-20" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Animated Title */}
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Développeur <span className="text-primary">Full-Stack MERN</span>
            <br />
            Créatif & Passionné
          </h1>

          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Spécialisé en React, Node.js et MongoDB. Je construis des
            applications web performantes, scalables et maintenables qui font
            vraiment la différence.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleScroll}
              className="px-8 py-3 bg-primary text-dark font-bold rounded-lg hover:bg-secondary transition-all transform hover:scale-105"
            >
              Voir mes projets 🚀
            </button>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary/10 transition"
            >
              Me contacter
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
```

---

### 4. About Section

**src/components/sections/About.jsx**

```jsx
import React, { useEffect, useState } from "react";
import useIntersection from "../../hooks/useIntersection";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = React.useRef(null);

  useIntersection(ref, () => setIsVisible(true));

  const skills = [
    { title: "Clean Code", icon: "📝" },
    { title: "Performance", icon: "⚡" },
    { title: "Security", icon: "🔒" },
    { title: "Testing", icon: "🧪" },
  ];

  return (
    <section id="about" className="py-20 bg-darkGray">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          À Propos de Moi
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Image/Avatar */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
            ref={ref}
          >
            <img
              src="your-image.jpg"
              alt="Votre photo"
              className="rounded-lg w-full aspect-square object-cover border-4 border-primary"
            />
          </div>

          {/* Right: Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Développeur Full-Stack passionné avec 3+ ans d'expérience. Je
              spécialise dans la stack MERN pour créer des applications web
              modernes, performantes et maintenables.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {skills.map((skill) => (
                <div
                  key={skill.title}
                  className="p-4 bg-dark rounded border border-primary/20 hover:border-primary transition"
                >
                  <span className="text-3xl">{skill.icon}</span>
                  <p className="text-white font-semibold mt-2">{skill.title}</p>
                </div>
              ))}
            </div>

            <p className="text-gray-300 mb-6">
              Ma philosophie: écrire du code testable, sécurisé et performant.
              Je suis engagé dans la collaboration, le mentoring et
              l'excellence.
            </p>

            <a
              href="#contact"
              className="inline-block px-6 py-3 bg-primary text-dark font-bold rounded hover:bg-secondary transition"
            >
              Discutons d'un projet
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
```

---

### 5. Skills Section

**src/components/sections/Skills.jsx**

```jsx
import React from "react";

const Skills = () => {
  const skillCategories = [
    {
      title: "🎨 Frontend",
      skills: [
        "React 18+",
        "JavaScript ES6+",
        "Tailwind CSS",
        "Testing (Jest, RTL)",
        "Performance Optimization",
      ],
    },
    {
      title: "⚙️ Backend",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "JWT Auth",
        "Security Best Practices",
      ],
    },
    {
      title: "🗄️ Databases",
      skills: [
        "MongoDB",
        "Mongoose ODM",
        "Aggregation Pipeline",
        "Indexing",
        "Data Modeling",
      ],
    },
    {
      title: "🚀 DevOps",
      skills: [
        "Docker",
        "CI/CD Pipelines",
        "Cloud Deployment",
        "Monitoring",
        "Linux",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-dark">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Compétences Techniques
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 bg-darkGray rounded-lg border border-primary/20 hover:border-primary transition-all hover:shadow-lg hover:shadow-primary/20"
            >
              <h3 className="text-xl font-bold text-white mb-4">
                {category.title}
              </h3>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="text-gray-300 flex items-start">
                    <span className="text-primary mr-2">▸</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Tech Stack Badges */}
        <div className="mt-16 p-8 bg-darkGray rounded-lg border border-primary/20">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Stack Complet
          </h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "React",
              "Node.js",
              "Express",
              "MongoDB",
              "Mongoose",
              "Tailwind",
              "Jest",
              "Docker",
              "AWS",
              "Git",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-dark rounded-full border border-primary/50 text-primary text-sm font-semibold hover:bg-primary hover:text-dark transition"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
```

---

### 6. Projects Section

**src/components/sections/Projects.jsx**

```jsx
import React, { useState } from "react";
import ProjectCard from "../projects/ProjectCard";

const Projects = () => {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "E-Commerce MERN",
      description:
        "Plateforme complète avec panier, paiement Stripe et notifications",
      image: "/projects/ecommerce.jpg",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "https://ecommerce-demo.vercel.app",
      github: "https://github.com/username/ecommerce-mern",
      category: "fullstack",
    },
    {
      id: 2,
      title: "Plateforme Collaborative",
      description: "App temps réel avec chat, tâches et vidéoconférence",
      image: "/projects/collab.jpg",
      technologies: ["React", "Socket.io", "WebRTC", "Express"],
      link: "https://collab-app.herokuapp.com",
      github: "https://github.com/username/collab-mern",
      category: "fullstack",
    },
    {
      id: 3,
      title: "Dashboard Analytics",
      description: "Visualisation données en temps réel avec exports",
      image: "/projects/analytics.jpg",
      technologies: ["React Query", "GraphQL", "Recharts", "MongoDB"],
      link: "https://analytics-demo.vercel.app",
      github: "https://github.com/username/analytics-mern",
      category: "frontend",
    },
    {
      id: 4,
      title: "MERN Generator CLI",
      description: "Package npm pour générer scaffolds MERN (500+ downloads)",
      image: "/projects/cli.jpg",
      technologies: ["Node.js", "npm", "Commander.js", "Handlebars"],
      link: "https://npmjs.com/mern-generator",
      github: "https://github.com/username/mern-generator",
      category: "tools",
    },
  ];

  const categories = [
    { label: "Tous", value: "all" },
    { label: "Full-Stack", value: "fullstack" },
    { label: "Frontend", value: "frontend" },
    { label: "Tools", value: "tools" },
  ];

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-darkGray">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-white mb-8 text-center">
          Projets Mis en Avant
        </h2>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`px-4 py-2 rounded-full font-semibold transition ${
                filter === cat.value
                  ? "bg-primary text-dark"
                  : "bg-dark text-gray-300 border border-primary/30 hover:border-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">Vous en voulez plus?</p>
          <a
            href="#contact"
            className="inline-block px-6 py-3 bg-primary text-dark font-bold rounded hover:bg-secondary transition"
          >
            Parlons d'un projet 🚀
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
```

---

### 7. Project Card

**src/components/projects/ProjectCard.jsx**

```jsx
import React, { useState } from "react";
import PropTypes from "prop-types";

const ProjectCard = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group rounded-lg overflow-hidden bg-dark border border-primary/20 hover:border-primary transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20">
        <img
          src={project.image || "/placeholder.jpg"}
          alt={project.title}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isHovered ? "scale-110" : "scale-100"
          }`}
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-primary text-dark font-bold rounded hover:bg-secondary transition"
          >
            Voir le site
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border-2 border-primary text-primary font-bold rounded hover:bg-primary/10 transition"
          >
            Code
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-4">{project.description}</p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-dark rounded text-xs font-semibold text-primary border border-primary/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string,
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
    link: PropTypes.string.isRequired,
    github: PropTypes.string.isRequired,
  }).isRequired,
};

export default ProjectCard;
```

---

### 8. Contact Form

**src/components/sections/Contact.jsx**

```jsx
import React, { useState } from "react";
import axios from "axios";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Opportunité emploi",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/contact`,
        formData,
      );

      setFeedback({
        type: "success",
        message: "✅ Message envoyé avec succès! Je vous répondrai rapidement.",
      });

      setFormData({
        name: "",
        email: "",
        subject: "Opportunité emploi",
        message: "",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: `❌ Erreur: ${error.response?.data?.message || "Réessayez ou contactez directement"}`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-dark">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-white mb-4 text-center">
          Prenons Contact
        </h2>
        <p className="text-gray-400 text-center mb-12">
          Vous avez une opportunité ou une question? Je suis toujours heureux
          d'échanger.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-darkGray p-8 rounded-lg border border-primary/20"
        >
          {/* Name */}
          <div className="mb-6">
            <label
              htmlFor="name"
              className="block text-white font-semibold mb-2"
            >
              Nom *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Votre nom"
              className="w-full px-4 py-2 bg-dark border border-gray-600 rounded text-white placeholder-gray-500 focus:outline-none focus:border-primary"
            />
          </div>

          {/* Email */}
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-white font-semibold mb-2"
            >
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="vous@example.com"
              className="w-full px-4 py-2 bg-dark border border-gray-600 rounded text-white placeholder-gray-500 focus:outline-none focus:border-primary"
            />
          </div>

          {/* Subject */}
          <div className="mb-6">
            <label
              htmlFor="subject"
              className="block text-white font-semibold mb-2"
            >
              Sujet
            </label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-dark border border-gray-600 rounded text-white focus:outline-none focus:border-primary"
            >
              <option value="Opportunité emploi">Opportunité emploi</option>
              <option value="Freelance">Freelance / Projet</option>
              <option value="Mentorat">Mentorat / Discussion</option>
              <option value="Autre">Autre</option>
            </select>
          </div>

          {/* Message */}
          <div className="mb-6">
            <label
              htmlFor="message"
              className="block text-white font-semibold mb-2"
            >
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              minLength={10}
              placeholder="Votre message ici..."
              rows="6"
              className="w-full px-4 py-2 bg-dark border border-gray-600 rounded text-white placeholder-gray-500 focus:outline-none focus:border-primary resize-none"
            />
          </div>

          {/* Feedback */}
          {feedback && (
            <div
              className={`mb-6 p-4 rounded ${
                feedback.type === "success"
                  ? "bg-green-900/30 text-green-400 border border-green-600"
                  : "bg-red-900/30 text-red-400 border border-red-600"
              }`}
            >
              {feedback.message}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-primary text-dark font-bold rounded hover:bg-secondary transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "📮 Envoi en cours..." : "Envoyer le message"}
          </button>
        </form>

        {/* Alternative Contacts */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-6">Ou contactez-moi directement</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a
              href="mailto:you@example.com"
              className="text-primary hover:text-secondary transition"
            >
              📧 you@example.com
            </a>
            <a
              href="https://linkedin.com"
              className="text-primary hover:text-secondary transition"
            >
              💼 LinkedIn
            </a>
            <a
              href="https://twitter.com"
              className="text-primary hover:text-secondary transition"
            >
              🐦 Twitter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
```

---

## 🎯 CUSTOM HOOKS

### useIntersection (Lazy Loading Elements)

**src/hooks/useIntersection.js**

```javascript
import { useEffect } from "react";

const useIntersection = (ref, callback, options = {}) => {
  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          callback();
          observer.unobserve(ref.current);
        }
      },
      {
        threshold: 0.1,
        ...options,
      },
    );

    observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, callback, options]);
};

export default useIntersection;
```

### useWindowSize

**src/hooks/useWindowSize.js**

```javascript
import { useState, useEffect } from "react";

const useWindowSize = () => {
  const [size, setSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
};

export default useWindowSize;
```

---

## 📚 PAGE STRUCTURE

### App.jsx

```jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import HomePage from "./pages/HomePage";
import BlogPage from "./pages/BlogPage";
import NotFoundPage from "./pages/NotFoundPage";
import "./App.css";

const App = () => {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;
```

### HomePage.jsx

```jsx
import React from "react";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Contact from "../components/sections/Contact";

const HomePage = () => (
  <>
    <Hero />
    <About />
    <Skills />
    <Projects />
    <Contact />
  </>
);

export default HomePage;
```

---

## ✅ CHECKLIST COMPOSANTS À IMPLÉMENTER

- [ ] Header & Navigation
- [ ] Footer
- [ ] Hero Section
- [ ] About Section
- [ ] Skills Section
- [ ] Projects Section
- [ ] Project Card
- [ ] Contact Form
- [ ] Blog Section
- [ ] Blog Post Page
- [ ] 404 Page
- [ ] Loading Skeleton
- [ ] Toast/Notification Component
- [ ] Modal/Dialog Component

---

**Ces composants forment la base de votre portfolio MERN!** ✨
