import React from 'react';
import ProjectCard from './ProjectCard';
import { Container, Row, Col } from 'react-bootstrap';
import { projectsdata } from '../../data/data';
import { Slide } from 'react-awesome-reveal';

const ProjectUI = () => {
  if (!projectsdata || projectsdata.length === 0) return null;

  return (
    <section id="project" className="project">
      <h2 className="text-center heading mb-5">My Projects</h2>
      <Slide direction="left" triggerOnce>
        <Container>
          <Row className="g-4 justify-content-center">
            {projectsdata.map((data) => (
              <Col key={data.id} xs={12} md={6} lg={4} className="d-flex justify-content-center">
                <ProjectCard data={data} />
              </Col>
            ))}
          </Row>
        </Container>
      </Slide>
    </section>
  );
};

export default ProjectUI;
