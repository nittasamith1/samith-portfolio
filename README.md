# Nitta Samith — AI & Backend Software Engineering Portfolio

Modern, full-desktop **Swiss Bold Architectural** personal portfolio built with **React 19**, **Vite 8**, **React Router 7**, and **Tailwind CSS v4**. Designed with warm paper (`#FBFBF9`), jet ink (`#111111`), vermilion (`#D92B04`) accents, expandable 3-column case-study drawers, and Paper/Ink mode switching.

## 🚀 Features

- **Full-Desktop Swiss Architectural Frame**: Fluid full-width responsive layout (`Archivo Black`, `Inter`, `IBM Plex Mono`) with Light/Dark mode switching.
- **Top 3 Resume Projects Showcase**: Smooth accordion rows revealing `01 / PROBLEM`, `02 / ARCHITECTURE`, and `03 / BENCHMARKS & LINKS` for **GeoMind AI**, **RentTogether**, and **CropPulse**.
- **Stack Cross-Filtering & Archive Search**: Interactive stack pills on the homepage highlight matching systems, plus category tabs and live search across all 16 verified repositories on `/projects`.
- **Executive CV Quick-View Modal**: Printable (`PRINT / SAVE PDF`) Swiss CV modal covering Aditya University (`9.04/10.00`), Eduexpose Internship, Top 3 Projects, HacXLerate 2026, and certifications.
- **Smooth Transitions**: `IntersectionObserver` scroll reveals, top reading progress bar, route page-enter animations, and clipboard-copy toast feedback.

## 📁 Project Structure

```text
├── public/                 # Static assets & favicons
├── src/
│   ├── components/
│   │   ├── common/         # SwissProjectRow, ResumeModal, SwissContactBlock, Toast, SectionHeader
│   │   └── layout/         # Navbar, Footer, Layout
│   ├── context/            # ThemeContext (Paper / Ink) & useTheme hook
│   ├── data/               # Resume & GitHub verified profile, projects, skills, timeline & careerGoals datasets
│   ├── hooks/              # useReveal IntersectionObserver hook
│   ├── pages/              # Routed pages (Home, Projects, Skills, About, Contact, 404)
│   ├── utils/              # Asset preloading helper
│   ├── App.jsx             # Route definitions & ThemeProvider wrapper
│   ├── index.css           # Swiss Bold design tokens, transitions & print styles
│   └── main.jsx            # Application entry point
├── index.html              # Google Fonts (Archivo Black, Inter, IBM Plex Mono) & SEO meta tags
└── vercel.json             # SPA routing rewrite rule for deployment
```

## 🛠️ Local Development

```bash
npm install
npm run dev
npm run lint
npm run build
```

## 🌐 Connect

- **Live Portfolio**: [samith-portfolio-ten.vercel.app](https://samith-portfolio-ten.vercel.app/)
- **GitHub**: [github.com/nittasamith1](https://github.com/nittasamith1)
- **LinkedIn**: [linkedin.com/in/samithnitta](https://www.linkedin.com/in/samithnitta/)
- **LeetCode**: [leetcode.com/u/nittasamith2](https://leetcode.com/u/nittasamith2/)
- **Email**: `samithnitta6@gmail.com`
