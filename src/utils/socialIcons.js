import {
  faFacebookF,
  faGithub,
  faInstagram,
  faLinkedinIn,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faGlobe } from "@fortawesome/free-solid-svg-icons";

export const socialIconMap = {
  github: faGithub,
  linkedin: faLinkedinIn,
  x: faXTwitter,
  twitter: faXTwitter,
  instagram: faInstagram,
  facebook: faFacebookF,
  email: faEnvelope,
  website: faGlobe,
};

export const getSocialIcon = (platform) => {
  if (!platform) return faGlobe;
  return socialIconMap[platform.toLowerCase()] || faGlobe;
};

export const openExternalLink = (url) => {
  if (!url) return;
  if (url.startsWith("mailto:")) {
    window.location.href = url;
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
};
