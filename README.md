# Developer Portfolio

A clean, customizable developer portfolio template built with React, Vite, and Bootstrap — designed so anyone can fork it and personalize it in minutes.

### Features

* **Single-File Customization:** Update all text, links, images, and sections from `src/data/data.js`.
* **Light & Dark Mode:** Built-in navbar theme toggle with `localStorage` persistence and configurable default theme.
* **Auto-Hiding Sections:** Leave any section array empty (`[]`) to automatically hide that section and its navbar link.
* **Responsive & Touch-Friendly:** Mobile-friendly navigation, responsive cards, scroll-triggered timeline animations, and tap/keyboard-accessible project flip cards.
* **Easy Theming:** Customize both dark and light color palettes, gradients, and fonts via CSS variables in `src/index.css`.

### Technologies Used

* [<img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB"/>](https://react.dev/)
* [<img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white"/>](https://vitejs.dev/)
* [<img src="https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white"/>](https://react-bootstrap.github.io/)

### Prerequisites

* [![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/) (v18+ recommended)
* [![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/)

### Run and Setup

1. Fork and clone the repository:

```bash
git clone https://github.com/SubramanyaKS/Developer-Portfolio.git
cd Developer-Portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL shown in your terminal (default):

```text
http://localhost:5173
```

5. Build for production:

```bash
npm run build
```

6. Preview the production build locally:

```bash
npm run preview
```

### How to Customize

Most of the portfolio can be customized without touching any React components:

1. **Edit your content in `src/data/data.js`:**
   * `siteConfig`: Navbar brand/logo text, footer text, and `defaultTheme` (`"dark"` or `"light"`).
   * `socialLinks`: Your social profiles (`github`, `linkedin`, `x`, `instagram`, `facebook`, `website`). Used in both the Hero and Contact sections.
   * `contactdata`: Contact heading, subtitle, and email address.
   * `homedata`: Name, intro line, typewriter roles, `resumeLink` (set to `""` to hide), and optional custom hero `image`.
   * `aboutdata`: Section heading, bio text, profile photo, and `techStack` icons.
   * `experiencedata`, `educationdata`, `skillsdata`, `projectsdata`: Add, edit, or remove entries. **Leave any array empty (`[]`) to automatically hide that section and its navbar link.**
2. **Replace images & resume:**
   * Place your photos inside `public/image/` and reference them as `./image/your-photo.jpg` in `src/data/data.js`.
   * Place your resume PDF in `public/resume.pdf` (or set `homedata.resumeLink` to an external URL).
3. **Customize colors, fonts & themes:**
   * Edit the dark (`:root`) and light (`[data-theme="light"]`) CSS variables in `src/index.css` (`--primary`, `--secondary`, `--icon-color`, `--card-bg`, `--bg-gradient`, `--font-body`, `--font-heading`).
4. **Update page title, favicon & social preview (SEO):**
   * Update `<title>`, `<meta name="description">`, and the Open Graph / Twitter Card tags in `index.html`, and replace `public/favicon.svg` with your own icon if desired.

### Deployment

This template is configured with `base: './'` in `vite.config.js` so it works out of the box on root domains and subpaths:

* **GitHub Pages (Automatic):**
  1. Fork this repository and customize `src/data/data.js`.
  2. In your GitHub repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
  3. Push to `main` — the included `.github/workflows/deploy.yml` workflow will automatically build and publish your site.
* **Vercel:** Import your forked repository at [vercel.com/new](https://vercel.com/new) (Vite is auto-detected; build command `npm run build`, output directory `dist`).
* **Netlify:** Import your forked repository at [app.netlify.com](https://app.netlify.com/) (build command `npm run build`, publish directory `dist`).

## Contribution

We welcome contributions! If you'd like to contribute to Developer Portfolio, please follow our [Contribution Guidelines](https://github.com/SubramanyaKS/Developer-Portfolio/blob/main/CONTRIBUTING.md).

### Credits

* SVG images used from [SVGRepo](https://www.svgrepo.com/)
