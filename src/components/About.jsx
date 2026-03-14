import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const keyStrengths = [
    'Java', 'React & JSX', 'Node.js', 'MySQL',
    'JavaScript (ES6+)', 'AI / RAG', 'Design Patterns'
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label">Get to know me</p>
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="about-card glass-card">
              <p>
                I am a full stack developer and influencer, born in 2002. After completing my{' '}
                <strong>Diploma in Civil Engineering</strong>, I joined Zoho School of Learning for one year,
                followed by one year of training at Zoho.
              </p>
              <p>
                In 2022, I became a <strong>Member Technical Staff</strong> at{' '}
                <span className="highlight">Zoho</span>, working as a full stack developer
                solving complex problems with programming and critical thinking.
              </p>
              <p>
                Beyond work, I'm deeply passionate about <strong>AI and emerging tech</strong>. I actively
                learn and build projects out of personal interest — like an AI-powered WhatsApp chatbot
                using RAG, embeddings, and cloud APIs — constantly pushing myself to grow.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="about-strengths"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="strengths-title">Key Strengths</h3>
            <div className="strengths-grid">
              {keyStrengths.map((skill, index) => (
                <motion.span
                  key={index}
                  className="strength-tag"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.08 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="tag-glow" />
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
