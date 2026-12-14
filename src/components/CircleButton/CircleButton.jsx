import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './circlebutton.css';

const CircleButton = ({ onClick, icon, ariaLabel }) => {
  return (
    <button
      type="button"
      className="circle-button"
      onClick={onClick}
      aria-label={ariaLabel}
      title={ariaLabel}
    >
      <FontAwesomeIcon className='icon' icon={icon} size="2x" />
    </button>
  );
};

export default CircleButton;
