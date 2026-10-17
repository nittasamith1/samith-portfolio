# Samith Nitta — AI & Software Engineering Portfolio

Modern, high-performance personal portfolio built with **React 19**, **Vite**, and **React Router**. Designed with sleek dark cyber glassmorphism aesthetics, cyan & teal neon accents, dynamic typing micro-animations, and full theme customization.

## 🚀 Features

- **Multi-Page SPA Architecture**: Built using `react-router-dom` with zero-refresh transitions and auto-scroll reset.
- **Dark & Light Mode**: Context-driven theme switcher with persistent `localStorage` preferences.
- **Dynamic Role Typewriter**: Interactive typing animation highlighting core engineering specializations.
- **Interactive Projects Showcase**: Category filtering across AI & Machine Learning, Backend Systems, Full-Stack, and Data Engineering with GitHub & Live Demo links.
- **Comprehensive Skills Breakdown**: Language proficiency matrix and categorized disciplines covering algorithms, frameworks, and continuous learning radar.
- **Engineering Journey Timeline**: Chronological narrative of academic and technical milestones at Aditya University.
- **Interactive Contact Suite**: One-click copy email feedback with toast notifications, social links, and response time guarantees.
- **Fast & Lightweight**: Built on Vite and bundled with Rolldown, achieving sub-second loads and 100% clean Oxlint compliance.

## 📁 Project Structure

```
├── public/                 # Static assets & favicons
├── src/
│   ├── assets/             # Brand logos & media assets
│   ├── components/
│   │   ├── common/         # Reusable UI (SectionHeader, ProjectCard, Toast, Icons)
│   │   ├── home/           # Homepage sections (Hero, Capabilities, Featured, CTA)
│   │   └── layout/         # Shell components (Navbar, Footer, Layout)
│   ├── context/            # ThemeContext & useTheme hook
│   ├── data/               # Sourced profile, projects, skills, and timeline datasets
│   ├── pages/              # Routed pages (Home, Projects, Skills, About, Contact, 404)
│   ├── App.jsx             # Route definitions & ThemeProvider wrapper
│   ├── index.css           # Global design tokens, animations, and CSS variables
│   └── main.jsx            # Application entry point
├── index.html              # SEO meta tags, OpenGraph, and Google Fonts
└── vercel.json             # SPA routing rewrite rule for deployment
```

## 🛠️ Local Development

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Run Oxlint
npm run lint

# Build production bundle
npm run build

# Preview production build
npm run preview
```

## 🌐 Connect

- **GitHub**: [github.com/nittasamith1](https://github.com/nittasamith1)
- **LinkedIn**: [linkedin.com/in/samithnitta](https://www.linkedin.com/in/samithnitta/)
- **Email**: `samithnitta6@gmail.com`
