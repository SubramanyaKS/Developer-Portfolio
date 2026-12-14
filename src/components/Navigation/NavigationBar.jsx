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
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  siteConfig,
  experiencedata,
  educationdata,
  skillsdata,
  projectsdata,
} from "../../data/data";

const NavigationBar = () => {
  const navItems = [
    { label: "Home", href: "#home", icon: faHome, show: true },
    { label: "About", href: "#about", icon: faUser, show: true },
    {
      label: "Experience",
      href: "#experience",
      icon: faBriefcase,
      show: experiencedata.length > 0,
    },
    {
      label: "Education",
      href: "#education",
      icon: faBookOpen,
      show: educationdata.length > 0,
    },
    {
      label: "Skills",
      href: "#skills",
      icon: faLaptopCode,
      show: skillsdata.length > 0,
    },
    {
      label: "Projects",
      href: "#project",
      icon: faCode,
      show: projectsdata.length > 0,
    },
    { label: "Contact", href: "#contact", icon: faGlobe, show: true },
  ].filter((item) => item.show);

  return (
    <Navbar
      collapseOnSelect
      expand="lg"
      variant="dark"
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
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
          <Nav className="ms-auto">
            {navItems.map((item) => (
              <Nav.Link key={item.href} className="navig m-2" href={item.href}>
                <span className="navigation-link d-flex align-items-center gap-2">
                  <FontAwesomeIcon icon={item.icon} />
                  {item.label}
                </span>
              </Nav.Link>
            ))}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
