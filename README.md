<p align="center">
  <img src="./public/favicon.svg" alt="Samith Nitta Logo" width="64" height="64" />
</p>

<h1 align="center">SAMITH NITTA — AI &amp; SOFTWARE ENGINEER</h1>

<p align="center">
  <strong>Swiss Bold Architectural Portfolio</strong> built with React 19, Vite 8, React Router 7, and Tailwind CSS v4.
</p>

<p align="center">
  <a href="https://samith-portfolio-ten.vercel.app/"><img src="https://img.shields.io/badge/LIVE_SITE-D92B04?style=flat-square&logo=vercel&logoColor=FBFBF9" alt="Live Portfolio" /></a>
  <img src="https://img.shields.io/badge/REACT-19-111111?style=flat-square&logo=react&logoColor=FBFBF9" alt="React 19" />
  <img src="https://img.shields.io/badge/VITE-8-111111?style=flat-square&logo=vite&logoColor=FBFBF9" alt="Vite 8" />
  <img src="https://img.shields.io/badge/TAILWIND_CSS-v4-111111?style=flat-square&logo=tailwindcss&logoColor=FBFBF9" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/OXLINT-0_WARNINGS-111111?style=flat-square" alt="Oxlint Clean" />
</p>

---

## 01 / Overview

A high-contrast, responsive engineering portfolio presenting **Nitta Samith's** AI/ML pipelines, Python backend systems, internship experience, and open-source work — built with Swiss International Typographic clarity (`Archivo Black`, `Inter`, `IBM Plex Mono`), uniform hairline grids, Paper/Ink theme switching, and strictly verified metrics.

---

## 02 / Featured Systems (Top 3 Resume Projects)

| #    | Project          | Core Stack                                                       | Verified Benchmarks                                                            | Links                                                                                                                     |
| :--- | :--------------- | :--------------------------------------------------------------- | :----------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------ |
| `01` | **GeoMind AI**   | Python, FastAPI, XGBoost, SHAP, LangGraph, Firestore, Docker     | `0.9570 R²` (`48,000+` rows), `< 2 ms` inference, `57` Pytest tests           | [Repo](https://github.com/nittasamith1/geomind-ai) · [Live](https://geomind---ai.web.app)                                |
| `02` | **RentTogether** | Python, Django DRF, PostgreSQL (`SELECT FOR UPDATE`), React      | `0` double-bookings under `50` concurrent threads, `197` passing tests         | [Repo](https://github.com/nittasamith1/RentTogether) · [Live](https://renttogether.vercel.app/)                          |
| `03` | **CropPulse**    | Python, PyTorch (`MobileNetV2` + Grad-CAM), FastAPI, `pgvector`  | `84.3%` risk accuracy (`1,511` IoT rows), `83.0%` NLP intent, `90` tests       | [Repo](https://github.com/nittasamith1/CropPulse-Agriculture-AI) · [Live](https://crop-pulse-agriculture-ai.vercel.app)  |

---

## 03 / Technical Architecture

### Core Capabilities

| Layer               | Implementation Details                                                                                                          |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------ |
| **Visual System**   | Full-width desktop frame (`max-width: 1920px`), Paper (`#FBFBF9`) / Ink (`#0E0E0D`) persistence, subtle SVG paper grain overlay |
| **Case Studies**    | Smooth 3-column accordion drawers detailing `01 / PROBLEM`, `02 / ARCHITECTURE`, and `03 / BENCHMARKS & LINKS`                  |
| **Cross-Filtering** | Interactive technology pills on `/` highlight matching flagship systems; `/projects` provides category filters and live search  |
| **Executive CV**    | Built-in printable Swiss CV modal (`PRINT / SAVE PDF`) covering Aditya University (`9.04 CGPA`), Eduexpose internship, & awards |
| **Responsiveness**  | Verified grid breakpoints, accessible focus states, and overflow guards across `320px+` mobile, tablet, laptop, & wide desktop  |

### Verified Engineering Stack

| Category                | Technologies                                                              |
| :---------------------- | :------------------------------------------------------------------------ |
| **Languages**           | `Python`, `Java`, `C++`, `C`                                              |
| **Backend & Testing**   | `FastAPI`, `Django REST Framework`, `Pydantic v2`, `SQLAlchemy`, `Pytest` |
| **AI / ML & Retrieval** | `PyTorch`, `XGBoost`, `Scikit-learn`, `SHAP`, `LangGraph`, `pgvector`     |
| **Databases & DevOps**  | `PostgreSQL`, `MySQL`, `MongoDB`, `Cloud Firestore`, `Redis`, `Docker`    |
| **Frontend**            | `HTML`, `CSS`, `React`, `JavaScript`                                      |

---

## 04 / Routes & Design Tokens

### Application Routes

| Route       | Component      | Description                                                                           |
| :---------- | :------------- | :------------------------------------------------------------------------------------ |
| `/`         | `HomePage`     | Hero display, Telemetry Strip, About & Philosophy, Top 3 Projects, Stack Pills, CTA   |
| `/projects` | `ProjectsPage` | Searchable archive across all 16 curated repositories with category filtering         |
| `/skills`   | `SkillsPage`   | Structured matrix of languages, AI/ML, backend frameworks, databases, and frontend    |
| `/about`    | `AboutPage`    | Education (`9.04 / 10.00 CGPA`), Eduexpose internship, honors, and milestone timeline |
| `/contact`  | `ContactPage`  | Internship availability status, direct email copy toast, and developer profiles       |

### Swiss Palette Tokens

| CSS Token       | Paper (Light) | Ink (Dark) | Usage                                 |
| :-------------- | :------------ | :--------- | :------------------------------------ |
| `--swiss-paper` | `#FBFBF9`     | `#0E0E0D`  | Primary canvas background             |
| `--swiss-card`  | `#FFFFFF`     | `#161614`  | Telemetry cells & project drawers     |
| `--swiss-ink`   | `#111111`     | `#F4F4F0`  | Headlines, body ink & 1.5px rules     |
| `--swiss-red`   | `#D92B04`     | `#FF451C`  | Swiss Vermilion focal accents         |
| `--swiss-muted` | `#5A5A56`     | `#A1A19B`  | Monospace labels & secondary metadata |
| `--swiss-rule`  | `#D8D8D2`     | `#2B2B29`  | 1px structural hairline dividers      |

---

## 05 / Project Structure

```text
├── public/
│   └── favicon.svg                 # Custom Swiss Bold 'S' logo icon
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── ResumeModal.jsx     # Printable Swiss CV modal
│   │   │   ├── SectionHeader.jsx   # Index-numbered section header
│   │   │   ├── SwissContactBlock.jsx
│   │   │   ├── SwissProjectRow.jsx # Expandable 3-column case-study row
│   │   │   └── Toast.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── Navbar.jsx          # Sticky header, Resume modal trigger & Theme toggle
│   │   ├── GlobalPreloader.jsx
│   │   └── RouteProgressBar.jsx
│   ├── context/
│   │   ├── ThemeContext.jsx
│   │   └── useTheme.js
│   ├── data/
│   │   ├── profile.js              # Verified resume, Eduexpose, LeetCode & benchmark metrics
│   │   ├── projects.js             # Top 3 Resume + 13 curated repositories
│   │   ├── skills.js               # Categorized engineering skill matrix
│   │   └── timeline.js             # Education, internship & hackathon milestones
│   ├── hooks/
│   │   └── useReveal.js            # IntersectionObserver reveal hook
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ProjectsPage.jsx
│   │   ├── SkillsPage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── ContactPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html                      # Fonts, SEO meta tags & Swiss 'S' tab icon
├── package.json
└── vercel.json                     # SPA routing rewrite configuration
```

---

## 06 / Local Development

```bash
npm install      # Install dependencies
npm run dev      # Start Vite dev server
npm run lint     # Run oxlint (0 warnings, 0 errors)
npm run build    # Build production bundle to dist/
npm run preview  # Preview production build locally
```

---

## 07 / Connect

| Platform      | Link                                                                        |
| :------------ | :-------------------------------------------------------------------------- |
| **Portfolio** | [samith-portfolio-ten.vercel.app](https://samith-portfolio-ten.vercel.app/) |
| **GitHub**    | [github.com/nittasamith1](https://github.com/nittasamith1)                  |
| **LinkedIn**  | [linkedin.com/in/samithnitta](https://www.linkedin.com/in/samithnitta/)     |
| **LeetCode**  | [leetcode.com/u/nittasamith2](https://leetcode.com/u/nittasamith2/)         |
| **Email**     | `samithnitta6@gmail.com`                                                    |
