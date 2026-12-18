// =============================================================================
// PORTFOLIO CONFIGURATION
// Customize all text, links, images, and sections from this single file.
// Leave any section array empty (e.g. experiencedata = []) to hide that section.
// Place local images in the `public/image/` folder and reference them as `./image/filename.jpg`.
// =============================================================================

export const siteConfig = {
  brandName: "Your Logo",
  pageTitle: "Developer Portfolio",
  footerText: "Designed and built by Your Name",
  // Default color theme: "dark" or "light"
  defaultTheme: "dark",
};

export const socialLinks = [
  {
    name: "GitHub",
    platform: "github",
    url: "https://github.com/your-username",
  },
  {
    name: "LinkedIn",
    platform: "linkedin",
    url: "https://linkedin.com/in/your-username",
  },
  {
    name: "X (Twitter)",
    platform: "x",
    url: "https://x.com/your-username",
  },
  {
    name: "Instagram",
    platform: "instagram",
    url: "https://instagram.com/your-username",
  },
  {
    name: "Facebook",
    platform: "facebook",
    url: "https://facebook.com/your-username",
  },
];

export const contactdata = {
  heading: "Connect with me",
  subtitle: "Feel free to connect on these platforms.",
  email: "your.email@example.com",
};

export const homedata = {
  name: "Your Name",
  intro: "Hello, I am",
  tech: [
    "UI Designer",
    "Programmer",
    "MERN Stack Developer",
    "React Native Developer",
  ],
  // Set to a URL or place a PDF in `public/resume.pdf` and set "./resume.pdf". Leave "" to hide the button.
  resumeLink: "",
  // Optional: override the default hero illustration (e.g. "./image/hero.png"). Leave empty to use default.
  image: "",
};

export const aboutdata = {
  heading: "Who I am?",
  intro:
    "Hi, I am Your Name. I am passionate about developing complex applications that solve real-world problems impacting millions of users.",
  description:
    "Write a short bio about yourself here — your background, what excites you about software engineering, and what kind of projects or teams you love working with.",
  image: "./image/men.jpg",
  techStack: [
    {
      name: "CSS3",
      image: "https://img.icons8.com/color/48/000000/css3.png",
    },
    {
      name: "React",
      image: "https://img.icons8.com/ultraviolet/48/000000/react--v1.png",
    },
    {
      name: "JavaScript",
      image: "https://img.icons8.com/color/48/000000/javascript--v1.png",
    },
  ],
};

export const experiencedata = [
  {
    id: 1,
    title: "Web Developer",
    subtitle: "ABC Innovations Pvt. Ltd.",
    duration: "2023 - Present",
    description: "Worked as a web developer and built responsive web applications.",
    image: "./image/project.jpg",
    githubLink: "https://github.com/",
    website: "https://example.com",
  },
  {
    id: 2,
    title: "Software Engineer",
    subtitle: "XYZ Company",
    duration: "2022 - 2023",
    description:
      "My first internship helped me gain hands-on experience in web development. Worked on project 'ABC'.",
    image: "./image/project.jpg",
    githubLink: "https://github.com/",
    website: "https://example.com",
  },
];

export const projectsdata = [
  {
    id: 1,
    title: "AXB Application",
    subtitle: "API Based Application",
    description:
      "A brief description of what this project does, the problem it solves, and your role in building it.",
    image: "./image/project.jpg",
    githubLink: "https://github.com/",
    websiteLink: "https://example.com",
    downloadLink: null,
    tech: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 2,
    title: "Personal Application",
    subtitle: "Web Application",
    description:
      "A brief description of what this project does, the problem it solves, and your role in building it.",
    image: "./image/project.jpg",
    githubLink: "https://github.com/",
    websiteLink: "https://example.com",
    downloadLink: null,
    tech: ["React", "Bootstrap"],
  },
  {
    id: 3,
    title: "Portfolio Project",
    subtitle: "Full Stack Application",
    description:
      "A brief description of what this project does, the problem it solves, and your role in building it.",
    image: "./image/project.jpg",
    githubLink: "https://github.com/",
    websiteLink: "https://example.com",
    downloadLink: null,
    tech: ["Node.js", "React"],
  },
];

export const skillsdata = [
  {
    id: 1,
    name: "Python",
    image: "https://img.icons8.com/color/48/000000/python--v1.png",
  },
  {
    id: 2,
    name: "Java",
    image: "https://img.icons8.com/color/48/000000/java-coffee-cup-logo--v1.png",
  },
  {
    id: 3,
    name: "HTML5",
    image: "https://img.icons8.com/color/48/000000/html-5--v1.png",
  },
  {
    id: 4,
    name: "JavaScript",
    image: "https://img.icons8.com/color/48/000000/javascript--v1.png",
  },
  {
    id: 5,
    name: "React",
    image: "https://img.icons8.com/ultraviolet/48/000000/react--v1.png",
  },
];

export const educationdata = [
  {
    id: 1,
    college: "Your College Name",
    university: "Your University Name",
    course: "B.Tech / B.E. in Computer Science",
    year: "2020 - 2024",
    grade: "CGPA: 8.5 / 10",
  },
  {
    id: 2,
    college: "Your Pre-University / High School",
    university: "State / Central Board",
    course: "Higher Secondary (12th)",
    year: "2018 - 2020",
    grade: "Percentage: 90%",
  },
  {
    id: 3,
    college: "Your School Name",
    university: "State / Central Board",
    course: "Secondary School (10th)",
    year: "2018",
    grade: "Percentage: 92%",
  },
];
