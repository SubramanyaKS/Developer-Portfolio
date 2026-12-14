# Developer Portfolio

A customizable developer portfolio template built with React, Vite, and Bootstrap.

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

### How to Customize

Most of the portfolio can be customized without touching any React components:

1. **Edit your content in `src/data/data.js`:**
   * `siteConfig`: Navbar brand/logo text and footer text.
   * `socialLinks`: Your social profiles (`github`, `linkedin`, `x`, `instagram`, `facebook`, `website`). Used in both the Hero and Contact sections.
   * `contactdata`: Contact heading, subtitle, and email address.
   * `homedata`: Name, intro line, typewriter roles, `resumeLink` (set to `""` to hide), and optional custom hero `image`.
   * `aboutdata`: Bio text, profile photo, and `techStack` icons.
   * `experiencedata`, `educationdata`, `skillsdata`, `projectsdata`: Add, edit, or remove entries. **Leave any array empty (`[]`) to automatically hide that section and its navbar link.**
2. **Replace images & resume:**
   * Place your photos inside `public/image/` and reference them as `./image/your-photo.jpg` in `src/data/data.js`.
   * Place your resume PDF in `public/resume.pdf` (or set `homedata.resumeLink` to an external URL).
3. **Customize colors & theme:**
   * Edit the CSS variables in `src/index.css` (`--primary`, `--lighter-primary`, `--secondary`, `--icon-color`, `--bg-gradient`).
4. **Update page title & favicon:**
   * Update `<title>`, `<meta name="description">`, and the favicon in `index.html`.

## Contribution

We welcome contributions! If you'd like to contribute to Developer Portfolio, please follow our [Contribution Guidelines](https://github.com/SubramanyaKS/Developer-Portfolio/blob/main/CONTRIBUTING.md).

### Credits

* SVG images used from [SVGRepo](https://www.svgrepo.com/)
