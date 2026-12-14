import React from "react";
import "./project.css";
import fallbackImage from "../../assets/image/project.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExternalLink, faDownload } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

const ProjectCard = ({ data }) => {
  const projectImage = data.image || fallbackImage;

  return (
    <div className="shadow-lg flip-card">
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <img
            src={projectImage}
            className="card-img-top"
            alt={data.title || "Project thumbnail"}
          />
          <h4 className="card-title text-center mt-2">{data.title}</h4>
          <h6 className="card-subtitle text-center">{data.subtitle}</h6>
          {Array.isArray(data.tech) && data.tech.length > 0 && (
            <p className="tech text-center m-3">
              {data.tech.map((item) => item.trim()).join(" • ")}
            </p>
          )}
        </div>
        <div className="flip-card-back">
          <p className="card-text">{data.description}</p>
          <div className="social-buttons mt-4">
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
