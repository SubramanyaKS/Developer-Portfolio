import React from 'react';
import './contact.css';
import CircleButton from '../../components/CircleButton/CircleButton';
import { contactdata, socialLinks } from '../../data/data';
import { getSocialIcon, openExternalLink } from '../../utils/socialIcons';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <h2 className="text-center heading mb-0" style={{ fontFamily: "cursive" }}>
        &nbsp; {contactdata.heading}
      </h2>
      <h5 className="mb-2">{contactdata.subtitle}</h5>
      <div className="icon-button-container">
        {socialLinks.map((social) => (
          <CircleButton
            key={social.name}
            icon={getSocialIcon(social.platform)}
            ariaLabel={social.name}
            onClick={() => openExternalLink(social.url)}
          />
        ))}
        {contactdata.email && (
          <CircleButton
            icon={getSocialIcon("email")}
            ariaLabel="Email"
            onClick={() => openExternalLink(`mailto:${contactdata.email}`)}
          />
        )}
      </div>
    </section>
  );
};

export default Contact;
