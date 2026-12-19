<div align="center">

# Developer Portfolio

**A modern, responsive, and easy-to-customize developer portfolio template built with React, Vite, and Bootstrap.**

[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)](https://react-bootstrap.github.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-03fc7f?style=for-the-badge)](./LICENSE)

[Live Demo](https://subramanyaks.github.io/Developer-Portfolio/) · [Report Bug](https://github.com/SubramanyaKS/Developer-Portfolio/issues/new?template=bug_report.md) · [Request Feature](https://github.com/SubramanyaKS/Developer-Portfolio/issues/new?template=feature_request.md)

</div>

---

## Overview

**Developer Portfolio** is designed so anyone can fork the repository, update a single configuration file, and deploy a personal portfolio in minutes—without needing to modify React components.

### Key Features

- **Single-File Content Config:** Update your name, bio, social links, resume, experience, education, skills, and projects from `src/data/data.js`.
- **Light & Dark Mode:** Built-in navbar theme toggle with `localStorage` persistence, configurable default theme, and zero flash-of-wrong-theme on reload.
- **Auto-Hiding Sections:** Leave any section array (`experiencedata`, `educationdata`, `skillsdata`, `projectsdata`) empty (`[]`) to automatically hide both the section and its navbar link.
- **Responsive & Accessible UX:** Scroll-spy active navbar highlights, floating Back-to-Top button, keyboard "Skip to content" link, tap/keyboard-accessible project flip cards, and lazy-loaded images.
- **One-Place Theming:** Customize dark/light color palettes, background gradients, and typography via CSS variables in `src/index.css`.
- **SEO & CI/CD Ready:** Preconfigured Open Graph / Twitter Card metadata, ESLint workflow (`.github/workflows/ci.yml`), and automatic GitHub Pages deployment (`.github/workflows/deploy.yml`).

---

## Preview

> Add screenshots of your deployed portfolio here (e.g., Dark Mode and Light Mode) once published.

<!--
| Dark Mode | Light Mode |
| :---: | :---: |
| ![Dark Mode](./public/image/preview-dark.png) | ![Light Mode](./public/image/preview-light.png) |
-->

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Git](https://git-scm.com/)

### Installation & Local Development

1. **Fork and clone the repository:**
   ```bash
   git clone https://github.com/SubramanyaKS/Developer-Portfolio.git
   cd Developer-Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local Vite development server with hot reload |
| `npm run build` | Creates an optimized production build in `dist/` |
| `npm run preview` | Serves the production build locally for verification |
| `npm run lint` | Runs ESLint across the codebase |

---

## Customization Guide

### 1. Update Portfolio Content (`src/data/data.js`)

| Export | What It Controls |
| :--- | :--- |
| `siteConfig` | Navbar `brandName`, browser `pageTitle`, `footerText`, and `defaultTheme` (`"dark"` or `"light"`) |
| `socialLinks` | Social profiles (`github`, `linkedin`, `x`, `instagram`, `facebook`, `website`) used in Hero & Contact |
| `contactdata` | Contact section `heading`, `subtitle`, and `email` (`mailto:`) |
| `homedata` | Hero `name`, `intro`, typewriter `tech` roles, `resumeLink` (leave `""` to hide), and optional hero `image` |
| `aboutdata` | About `heading`, `intro`, `description`, profile `image`, and `techStack` icons |
| `experiencedata` | Work experience cards (`title`, `subtitle`, `duration`, `description`, `image`, `githubLink`, `website`) |
| `educationdata` | Timeline entries (`course`, `college`, `university`, `year`, `grade`) |
| `skillsdata` | Skill cards (`name`, `image`) |
| `projectsdata` | Flip-card projects (`title`, `subtitle`, `description`, `image`, `tech`, `githubLink`, `websiteLink`, `downloadLink`) |

> **Tip:** Leaving `experiencedata`, `educationdata`, `skillsdata`, or `projectsdata` empty (`[]`) automatically hides that section and removes it from the navbar.

### 2. Replace Images & Resume

- Place your images in `public/image/` and reference them as `./image/your-file.jpg` in `src/data/data.js`.
- Place your resume PDF at `public/resume.pdf` and set `homedata.resumeLink` to `"./resume.pdf"` (or link to an external URL).

### 3. Customize Theme & Typography (`src/index.css`)

Update the CSS custom properties in `:root` (dark mode) and `[data-theme="light"]` (light mode) inside `src/index.css`:
- Colors & surfaces: `--primary`, `--secondary`, `--icon-color`, `--card-bg`, `--bg-gradient`
- Fonts: `--font-body`, `--font-heading`

### 4. Update SEO Metadata & Favicon (`index.html`)

- Update `<title>`, `<meta name="description">`, and Open Graph / Twitter Card tags (`og:url`, `og:title`, `og:description`, `og:image`) in `index.html`.
- Replace `public/favicon.svg` with your own icon if desired.

---

## Project Structure

```text
Developer-Portfolio/
├── .github/
│   ├── ISSUE_TEMPLATE/        # Bug report & feature request templates
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/             # CI (lint + build) & GitHub Pages deploy
├── public/
│   ├── favicon.svg
│   └── image/                 # Place your profile & project images here
├── src/
│   ├── components/            # Shared UI (NavigationBar, BackToTop, CircleButton, Footer)
│   ├── data/data.js           # Single-file portfolio configuration
│   ├── features/              # Sections (Header, About, Experience, Education, Skills, Projects, Contact)
│   ├── hooks/useTheme.js      # Light/Dark theme hook with localStorage persistence
│   └── utils/socialIcons.js   # Platform icon mapping & safe link helper
├── index.html                 # SEO, Open Graph metadata & anti-FOUC theme script
└── vite.config.js             # Vite config with relative base path
```

---

## Deployment

`vite.config.js` is configured with `base: './'`, so the production build works seamlessly on both root domains and repository subpaths.

- **GitHub Pages (Automatic):**
  1. Fork this repository and customize `src/data/data.js`.
  2. In your repository, navigate to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
  3. Push to `main` — `.github/workflows/deploy.yml` will automatically build and publish your portfolio.
- **Vercel:** Import your repository at [vercel.com/new](https://vercel.com/new) (Build Command: `npm run build`, Output Directory: `dist`).
- **Netlify:** Import your repository at [app.netlify.com](https://app.netlify.com/) (Build Command: `npm run build`, Publish Directory: `dist`).

---

## Contributing

Contributions, issues, and feature requests are welcome! Please read the [Contribution Guidelines](./CONTRIBUTING.md) before opening a pull request.

## License

This project is open source and available under the [MIT License](./LICENSE).

## Credits

- Icons & SVG resources from [Font Awesome](https://fontawesome.com/), [Icons8](https://icons8.com/), and [SVGRepo](https://www.svgrepo.com/).
