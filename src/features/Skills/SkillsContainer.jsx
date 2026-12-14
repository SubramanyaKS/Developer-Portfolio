import React from 'react';
import { Slide } from 'react-awesome-reveal';

const SkillsContainer = ({ data }) => {
  return (
    <Slide direction="right" triggerOnce>
      <div className="shadow-lg skill-container p-5 text-center" title={data.name}>
        <img src={data.image} alt={data.name || "Skill icon"} />
      </div>
    </Slide>
  );
};

export default SkillsContainer;
