import React from 'react';
import { motion } from 'framer-motion';
import { FaYoutube } from 'react-icons/fa';
import './Media.css';

const YOUTUBE_URL = 'https://www.youtube.com/@Mani_OnTheGo';

const Media = () => {
  return (
    <section id="beyond-work" className="section beyond-work-section">
      <div className="container">
        <motion.div
          className="beyond-work-card glass-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="beyond-work-label">Beyond Work</p>
          <h2 className="beyond-work-title">Mani On The Go</h2>
          <p className="beyond-work-description">
            I explore places, experiences, and perspectives that go beyond my work in software.
            Through travel and lifestyle content on YouTube, I share what I discover—grounded in curiosity and a focus on craft.
          </p>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="beyond-work-youtube"
            aria-label="YouTube – Mani On The Go"
          >
            <FaYoutube className="beyond-work-youtube-icon" />
            <span className="beyond-work-youtube-text">YouTube</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Media;
