import React from 'react';
import { Container, Row, Col } from "react-bootstrap";
import defaultHeroImage from '../../assets/image/developer_4.png';
import { Typewriter } from 'react-simple-typewriter';
import './Header.css';
import { homedata, socialLinks } from '../../data/data';
import CircleButton from '../../components/CircleButton/CircleButton';
import { getSocialIcon, openExternalLink } from '../../utils/socialIcons';

const Header = () => {
  const heroImage = homedata.image || defaultHeroImage;

  const handleGetInTouch = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="home" id="home" style={{ backgroundColor: "var(--primary)", color: "var(--text-primary)" }}>
      <Container>
        <Row className="align-items-center">
          <Col md={6} sm={12} className="home-content">
            <h5 className="mb-2">{homedata.intro}</h5>
            <h1 className="mb-3 name">{homedata.name}</h1>
            <h3 className="mb-4">
              I Am{' '}
              <span className="typewriter-text">
                <Typewriter
                  words={homedata.tech}
                  loop={0}
                  cursor
                  cursorStyle="_"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </span>
            </h3>
            {socialLinks.length > 0 && (
              <div className="icons-button-container">
                {socialLinks.map((social) => (
                  <CircleButton
                    key={social.name}
                    icon={getSocialIcon(social.platform)}
                    ariaLabel={social.name}
                    onClick={() => openExternalLink(social.url)}
                  />
                ))}
              </div>
            )}
            <button type="button" className="outline-button" onClick={handleGetInTouch}>
              Get in Touch
            </button>
            {homedata.resumeLink && (
              <button
                type="button"
                className="outline-button m-2"
                onClick={() => openExternalLink(homedata.resumeLink)}
              >
                Resume
              </button>
            )}
          </Col>
          <Col className="home-pic" md={6} sm={12}>
            <img src={heroImage} alt={`${homedata.name} illustration`} />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Header;
