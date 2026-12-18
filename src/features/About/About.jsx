import React from 'react';
import './About.css';
import { Container, Row, Col } from "react-bootstrap";
import { aboutdata } from '../../data/data';
import { Zoom } from "react-awesome-reveal";

const About = () => {
  return (
    <section className="about" id="about">
      <Container>
        <h2 className="heading">{aboutdata.heading || "Who I am?"}</h2>
        <Zoom triggerOnce>
          <Row className="align-items-center">
            <Col xs={12} md={8}>
              <p className="info">{aboutdata.intro}</p>
              <p className="info">{aboutdata.description}</p>
              {aboutdata.techStack && aboutdata.techStack.length > 0 && (
                <div>
                  <h6><b>Tech Stack</b></h6>
                  {aboutdata.techStack.map((tech) => (
                    <img
                      key={tech.name}
                      src={tech.image}
                      alt={tech.name}
                      title={tech.name}
                      className="me-2"
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
              )}
            </Col>
            <Col xs={12} md={4} className="text-center mt-4 mt-md-0">
              <img
                src={aboutdata.image}
                className="img-fluid rounded"
                style={{ maxHeight: "300px", objectFit: "cover" }}
                alt="Profile"
                loading="lazy"
                decoding="async"
              />
            </Col>
          </Row>
        </Zoom>
      </Container>
    </section>
  );
};

export default About;
