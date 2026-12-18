import { useEffect, useMemo, useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import "./NavigationBar.css";
import {
  faHome,
  faUser,
  faBookOpen,
  faBriefcase,
  faCode,
  faGlobe,
  faLaptopCode,
  faSun,
  faMoon,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  siteConfig,
  experiencedata,
  educationdata,
  skillsdata,
  projectsdata,
} from "../../data/data";
import { useTheme } from "../../hooks/useTheme";

const NavigationBar = () => {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");

  const navItems = useMemo(
    () =>
      [
        { id: "home", label: "Home", href: "#home", icon: faHome, show: true },
        { id: "about", label: "About", href: "#about", icon: faUser, show: true },
        {
          id: "experience",
          label: "Experience",
          href: "#experience",
          icon: faBriefcase,
          show: experiencedata.length > 0,
        },
        {
          id: "education",
          label: "Education",
          href: "#education",
          icon: faBookOpen,
          show: educationdata.length > 0,
        },
        {
          id: "skills",
          label: "Skills",
          href: "#skills",
          icon: faLaptopCode,
          show: skillsdata.length > 0,
        },
        {
          id: "project",
          label: "Projects",
          href: "#project",
          icon: faCode,
          show: projectsdata.length > 0,
        },
        {
          id: "contact",
          label: "Contact",
          href: "#contact",
          icon: faGlobe,
          show: true,
        },
      ].filter((item) => item.show),
    []
  );

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [navItems]);

  return (
    <Navbar
      collapseOnSelect
      expand="lg"
      variant={theme === "dark" ? "dark" : "light"}
      sticky="top"
      className="shadow-lg p-3 mb-0"
    >
      <Container>
        <Navbar.Brand
          href="#home"
          style={{
            color: "var(--secondary)",
            fontWeight: "bold",
          }}
        >
          {siteConfig.brandName}
        </Navbar.Brand>
        <div className="d-flex align-items-center gap-2 order-lg-last">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            <FontAwesomeIcon icon={theme === "dark" ? faSun : faMoon} />
          </button>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        </div>
        <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
          <Nav className="ms-auto me-lg-3">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Nav.Link
                  key={item.href}
                  className={`navig m-2 ${isActive ? "active" : ""}`}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                >
                  <span className="navigation-link d-flex align-items-center gap-2">
                    <FontAwesomeIcon icon={item.icon} />
                    {item.label}
                  </span>
                </Nav.Link>
              );
            })}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
