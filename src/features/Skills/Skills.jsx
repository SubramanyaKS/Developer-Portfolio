import React from 'react';
import { Container, Col, Row } from 'react-bootstrap';
import { skillsdata } from '../../data/data';
import SkillsContainer from './SkillsContainer';
import './Skills.css';

function Skills() {
  if (!skillsdata || skillsdata.length === 0) return null;

  return (
    <section id="skills" className="skills">
      <h2 className="text-center heading mb-5">Skills</h2>
      <Container>
        <Row className="g-4 row-cols-2 row-cols-sm-3 row-cols-md-5 justify-content-center">
          {skillsdata.map((data, i) => (
            <Col
              key={data.id ?? i}
              className="d-flex align-items-center justify-content-center"
            >
              <SkillsContainer data={data} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Skills;
