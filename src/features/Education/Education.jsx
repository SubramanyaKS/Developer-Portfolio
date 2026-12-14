import { Container } from 'react-bootstrap';
import EducationCard from './EducationCard';
import { educationdata } from '../../data/data';
import './Education.css';

const Education = () => {
  if (!educationdata || educationdata.length === 0) return null;

  return (
    <section className="education-content" id="education">
      <h2 className="text-center heading mb-5" style={{ fontFamily: "cursive" }}>
        &nbsp; Education.
      </h2>
      <Container>
        <div className="timeline">
          {educationdata.map((data, i) => (
            <div
              key={data.id ?? i}
              className={`container-e ${
                i % 2 === 0 ? "left-container" : "right-container"
              }`}
            >
              <div className="timeline-bullet"></div>
              <EducationCard data={data} />
              <span
                className={
                  i % 2 === 0 ? "left-container-arrow" : "right-container-arrow"
                }
              ></span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Education;
