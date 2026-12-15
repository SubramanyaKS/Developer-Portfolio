import React from 'react';
import Card from 'react-bootstrap/Card';
import './experience.css';

const ExperienceCard = ({ data }) => {
  return (
    <Card className="experience-card shadow-lg p-3 rounded h-100 w-100">
      {data.image && (
        <img
          src={data.image}
          className="card-img-top experience-card-img rounded"
          alt={`${data.title} at ${data.subtitle}`}
        />
      )}
      <Card.Body className="d-flex flex-column">
        <Card.Title className="experience-card-title">{data.title}</Card.Title>
        <Card.Subtitle className="experience-card-subtitle mb-3">
          {data.subtitle}
        </Card.Subtitle>
        <Card.Text className="experience-card-text">
          {data.description}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default ExperienceCard;
