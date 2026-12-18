import React from 'react';
import { Slide } from 'react-awesome-reveal';

const SkillsContainer = ({ data }) => {
  return (
    <Slide direction="up" triggerOnce>
      <div className="shadow-lg skill-container text-center" title={data.name}>
        <img
          src={data.image}
          alt={data.name || "Skill icon"}
          width={48}
          height={48}
          loading="lazy"
          decoding="async"
        />
        {data.name && <span className="skill-name">{data.name}</span>}
      </div>
    </Slide>
  );
};

export default SkillsContainer;
