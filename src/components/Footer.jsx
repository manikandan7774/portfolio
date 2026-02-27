import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-logo">Mani On The Go</span>
          </div>
          <div className="footer-socials">
            <a href="mailto:kanm7774@gmail.com" aria-label="Email"><FaEnvelope /></a>
            <a href="https://www.linkedin.com/in/manikandan-r-08534919b" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://github.com/manikandan7774" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://www.instagram.com/m.r.manikandan/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
          </div>
          <div className="footer-copy">
            <p>&copy; {new Date().getFullYear()} Manikandan R &ndash; Mani On The Go</p>
            <p className="footer-tagline">Built with passion for code and creativity.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
