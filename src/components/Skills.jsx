import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaLayerGroup, FaDraftingCompass, FaTools, FaRobot } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'AI & Cloud',
      icon: <FaRobot />,
      color: '#f59e0b',
      skills: ['RAG', 'Embeddings', 'Groq API', 'OpenAI API', 'HuggingFace', 'Vector Database', 'Supabase', 'Render']
    },
    {
      title: 'Languages',
      icon: <FaCode />,
      color: '#7c3aed',
      skills: ['Java', 'JavaScript', 'Python', 'Node.js', 'SQL', 'HTML5', 'CSS3']
    },
    {
      title: 'Frameworks & Libraries',
      icon: <FaLayerGroup />,
      color: '#06b6d4',
      skills: ['React', 'Struts', 'JSX', 'Redux', 'Express.js']
    },
    {
      title: 'Engineering & Design',
      icon: <FaDraftingCompass />,
      color: '#ec4899',
      skills: ['AutoCAD', 'Revit', '3D Max', 'System Design', 'Java Design Patterns', 'Java Architecture']
    },
    {
      title: 'Tools & Concepts',
      icon: <FaTools />,
      color: '#22c55e',
      skills: ['MySQL', 'Git', 'Tomcat', 'RESTful APIs', 'Data Structures', 'OOPS', 'Problem Solving', 'Critical Thinking', 'Debugging', 'Agile']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-label" style={{ textAlign: 'center', justifyContent: 'center' }}>What I work with</p>
          <h2 className="section-title">Technical Skills</h2>
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              className="skill-card glass-card"
              key={index}
              variants={cardVariants}
              style={{ '--card-accent': category.color }}
            >
              <div className="skill-card-header">
                <div className="skill-icon-wrapper" style={{ color: category.color, background: `${category.color}15` }}>
                  {category.icon}
                </div>
                <h3 className="skill-card-title">{category.title}</h3>
              </div>
              <div className="skill-tags">
                {category.skills.map((skill, i) => (
                  <span className="skill-tag" key={i} style={{ '--tag-color': category.color }}>
                    {skill}
                  </span>
                ))}
              </div>
              <div className="skill-card-glow" style={{ background: `${category.color}08` }} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
