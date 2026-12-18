import React, { useState } from "react";
import "./project.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExternalLink, faDownload } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

const ProjectCard = ({ data }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const projectImage = data.image || "./image/project.jpg";

  const handleToggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToggleFlip();
    }
  };

  return (
    <div
      className={`shadow-lg flip-card ${isFlipped ? "is-flipped" : ""}`}
      onClick={handleToggleFlip}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${data.title} — click or press Enter to view details`}
    >
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <img
            src={projectImage}
            className="project-card-img"
            alt={data.title || "Project thumbnail"}
            loading="lazy"
            decoding="async"
          />
          <div className="project-card-body">
            <h4 className="project-card-title text-center">{data.title}</h4>
            <h6 className="project-card-subtitle text-center">{data.subtitle}</h6>
            {Array.isArray(data.tech) && data.tech.length > 0 && (
              <div className="tech-badges">
                {data.tech.map((item, idx) => (
                  <span key={idx} className="tech-badge">
                    {item.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="flip-card-back">
          <h5 className="project-card-title mb-3">{data.title}</h5>
          <p className="project-card-description">{data.description}</p>
          <div
            className="social-buttons"
            onClick={(e) => e.stopPropagation()}
          >
            {data.githubLink && (
              <a
                href={data.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-button d-inline-flex align-items-center justify-content-center"
                aria-label={`${data.title} GitHub repository`}
                title="View on GitHub"
              >
                <FontAwesomeIcon icon={faGithub} style={{ fontSize: "20px" }} />
              </a>
            )}
            {data.websiteLink && (
              <a
                href={data.websiteLink}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-button d-inline-flex align-items-center justify-content-center"
                aria-label={`${data.title} live website`}
                title="Live Demo"
              >
                <FontAwesomeIcon
                  icon={faExternalLink}
                  style={{ fontSize: "20px" }}
                />
              </a>
            )}
            {data.downloadLink && (
              <a
                href={data.downloadLink}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-button d-inline-flex align-items-center justify-content-center"
                aria-label={`Download ${data.title}`}
                title="Download"
              >
                <FontAwesomeIcon
                  icon={faDownload}
                  style={{ fontSize: "20px" }}
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
