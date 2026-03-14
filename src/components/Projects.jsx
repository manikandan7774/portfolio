import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaFilePdf, FaImage, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [selectedGallery, setSelectedGallery] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const projects = [
    {
      title: 'WhatsApp AI Chatbot',
      description: 'An AI-powered WhatsApp chatbot built with Node.js and WhatsApp Cloud API. Uses RAG with embeddings to answer questions intelligently, powered by Groq, OpenAI, and HuggingFace APIs with Supabase as the vector database.',
      tech: ['Node.js', 'WhatsApp Cloud API', 'RAG', 'Groq API', 'OpenAI', 'HuggingFace', 'Supabase', 'Render'],
      gradient: 'linear-gradient(135deg, #f59e0b, #f97316)',
      links: { github: 'https://github.com/manikandan7774/whatsapp-bot' }
    },
    {
      title: 'Employee Engagement Survey',
      description: 'A comprehensive module built at Zoho to calculate employee pulse. Features include complex survey logic, real-time reporting, and actionable analytics.',
      tech: ['Java', 'Struts', 'MySQL', 'React', 'Design Patterns'],
      gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
      links: {}
    },
    {
      title: 'Apartment Complex Design',
      description: 'A complete civil engineering project involving structural design, estimation, and blueprint creation for a multi-story apartment building.',
      tech: ['AutoCAD', 'Revit', 'Structural Analysis', 'Estimation'],
      gradient: 'linear-gradient(135deg, #06b6d4, #22d3ee)',
      links: { pdf: '/apartment-design.pdf' },
      gallery: [
        { url: '/apartment-plan.jpg', title: 'Floor Plan' },
        { url: '/apartment-elevation.jpg', title: 'Elevation View' },
        { url: '/apartment-firstfloor-plan.jpg', title: 'First Floor Plan' },
        { url: '/apartment-section.jpg', title: 'Section View' }
      ]
    }
  ];

  const openGallery = (gallery) => {
    setSelectedGallery(gallery);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeGallery = () => {
    setSelectedGallery(null);
    document.body.style.overflow = 'unset';
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % selectedGallery.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + selectedGallery.length) % selectedGallery.length);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label" style={{ textAlign: 'center', justifyContent: 'center' }}>Featured work</p>
          <h2 className="section-title">Projects</h2>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((project, index) => (
            <motion.div className="project-card" key={index} variants={cardVariants}>
              <div className="project-gradient-bar" style={{ background: project.gradient }} />
              <div className="project-content">
                <div className="project-number">0{index + 1}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech-list">
                  {project.tech.map((tech, i) => (
                    <span className="project-tech-tag" key={i}>{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.links?.github && (
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer" title="GitHub">
                      <FaGithub />
                    </a>
                  )}
                  {project.links?.external && (
                    <a href={project.links.external} target="_blank" rel="noopener noreferrer" title="View Project">
                      <FaExternalLinkAlt />
                    </a>
                  )}
                  {project.links?.pdf && (
                    <a href={project.links.pdf} target="_blank" rel="noopener noreferrer" title="View PDF">
                      <FaFilePdf />
                    </a>
                  )}
                  {project.gallery && (
                    <button className="gallery-btn" onClick={() => openGallery(project.gallery)} title="View Gallery">
                      <FaImage />
                    </button>
                  )}
                </div>
              </div>
              <div className="project-hover-glow" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedGallery && (
          <motion.div
            className="gallery-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeGallery}
          >
            <button className="modal-close" onClick={closeGallery}><FaTimes /></button>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-nav prev" onClick={prevImage}><FaChevronLeft /></button>
              <div className="image-container">
                <img
                  src={selectedGallery[currentImageIndex].url}
                  alt={selectedGallery[currentImageIndex].title}
                />
                <div className="image-info">
                  <span className="image-title">{selectedGallery[currentImageIndex].title}</span>
                  <span className="image-counter">{currentImageIndex + 1} / {selectedGallery.length}</span>
                </div>
              </div>
              <button className="modal-nav next" onClick={nextImage}><FaChevronRight /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
