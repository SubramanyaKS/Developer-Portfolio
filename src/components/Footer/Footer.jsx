import React from 'react';
import './Footer.css';
import { siteConfig } from '../../data/data';

const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer-text p-2 mb-0">{siteConfig.footerText}</p>
    </footer>
  );
};

export default Footer;
