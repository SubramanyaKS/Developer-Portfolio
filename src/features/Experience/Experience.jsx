import React from 'react';
import { experiencedata } from '../../data/data';
import { Container, Row, Col } from 'react-bootstrap';
import ExperienceCard from './ExperienceCard';
import './experience.css';
import { Slide } from 'react-awesome-reveal';

const Experience = () => {
  if (!experiencedata || experiencedata.length === 0) return null;

  return (
    <section id="experience" className="experience-content">
      <h2 className="text-center heading mb-5" style={{ fontFamily: "cursive" }}>
        &nbsp; Experience.
      </h2>
      <Slide direction="up" triggerOnce>
        <Container>
          <Row>
            {experiencedata.map((data) => (
              <Col key={data.id} xs={12} md={6} className="d-flex justify-content-center">
                <ExperienceCard data={data} />
              </Col>
            ))}
          </Row>
        </Container>
      </Slide>
    </section>
  );
};

export default Experience;
