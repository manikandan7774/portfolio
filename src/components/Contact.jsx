import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane, FaInstagram } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const accessKey = '833b3e4f-5a27-4fb3-8d65-22e3693e4304';

    const submissionData = {
      ...formData,
      access_key: accessKey,
      subject: `New Portfolio Message from ${formData.name}`,
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(submissionData)
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        alert(result.message || 'Oops! There was a problem. Please try again.');
      }
    } catch {
      alert('Oops! There was a problem connecting to the server. Please try again.');
    }
  };

  const socials = [
    { icon: <FaEnvelope />, href: 'mailto:kanm7774@gmail.com', label: 'Email' },
    { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/manikandan-r-08534919b', label: 'LinkedIn' },
    { icon: <FaGithub />, href: 'https://github.com/manikandan7774', label: 'GitHub' },
    { icon: <FaInstagram />, href: 'https://www.instagram.com/m.r.manikandan/', label: 'Instagram' },
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label" style={{ textAlign: 'center', justifyContent: 'center' }}>Let's connect</p>
          <h2 className="section-title">Get In Touch</h2>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="contact-info-card glass-card">
              <h3 className="contact-heading">Let's Talk</h3>
              <p className="contact-text">
                I'm currently open to new opportunities and collaborations. Whether you
                have a question or just want to say hi, feel free to reach out!
              </p>

              <div className="social-grid">
                {socials.map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target={social.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="social-card"
                  >
                    <span className="social-card-icon">{social.icon}</span>
                    <span className="social-card-label">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-wrapper glass-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Your message..."
                  rows="5"
                />
              </div>
              <button type="submit" className="btn submit-btn">
                {submitted ? 'Message Sent!' : <>Send Message <FaPaperPlane className="btn-icon" /></>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
