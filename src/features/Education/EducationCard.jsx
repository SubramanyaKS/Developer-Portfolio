import React from 'react';
import Card from 'react-bootstrap/Card';

const EducationCard = ({ data }) => {
  if (!data) return null;

  const institution = [data.college, data.university].filter(Boolean).join(" / ");

  return (
    <Card className="shadow-lg p-3 rounded mb-5">
      <Card.Body>
        <Card.Title>{data.course}</Card.Title>
        {institution && (
          <Card.Text className="college mb-0">{institution}</Card.Text>
        )}
        {data.year && (
          <Card.Text className="year mb-3">{data.year}</Card.Text>
        )}
        {data.grade && (
          <Card.Text className="grade mb-1">{data.grade}</Card.Text>
        )}
      </Card.Body>
    </Card>
  );
};

export default EducationCard;
