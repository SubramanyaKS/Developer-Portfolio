import React from 'react';
import Card from 'react-bootstrap/Card';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faExternalLink } from '@fortawesome/free-solid-svg-icons';
import './experience.css';

const ExperienceCard = ({ data }) => {
  return (
    <Card className="experience-card shadow-lg p-3 rounded h-100 w-100">
      {data.image && (
        <img
          src={data.image}
          className="card-img-top experience-card-img rounded"
          alt={`${data.title} at ${data.subtitle}`}
          loading="lazy"
        />
      )}
      <Card.Body className="d-flex flex-column">
        <Card.Title className="experience-card-title">{data.title}</Card.Title>
        <Card.Subtitle className="experience-card-subtitle mb-1">
          {data.subtitle}
        </Card.Subtitle>
        {data.duration && (
          <p className="experience-card-duration mb-3">{data.duration}</p>
        )}
        <Card.Text className="experience-card-text flex-grow-1">
          {data.description}
        </Card.Text>
        {(data.githubLink || data.website) && (
          <div className="experience-card-links mt-3">
            {data.githubLink && (
              <a
                href={data.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="experience-link-btn"
                aria-label={`${data.title} GitHub`}
              >
                <FontAwesomeIcon icon={faGithub} /> GitHub
              </a>
            )}
            {data.website && (
              <a
                href={data.website}
                target="_blank"
                rel="noopener noreferrer"
                className="experience-link-btn"
                aria-label={`${data.title} website`}
              >
                <FontAwesomeIcon icon={faExternalLink} /> Website
              </a>
            )}
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default ExperienceCard;
