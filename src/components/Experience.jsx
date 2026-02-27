import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBriefcase, FaGraduationCap, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
    const [activeTab, setActiveTab] = useState('work');

    const experiences = [
        {
            company: 'Zoho Corporation',
            role: 'Member Technical Staff',
            duration: '2022 - Present',
            location: 'Chennai, India',
            description: [
                'Developed the Annual Engagement Survey module to measure and analyze employee pulse.',
                'Designed comprehensive survey reports providing actionable insights for customers.',
                'Optimized client-side performance by creating fast, reusable React components.',
                'Implemented robust backend logic using Java, MySQL, and design patterns like Onion and Strategy.'
            ]
        },
        {
            company: 'Zoho Corporation',
            role: 'ZS Trainee',
            duration: '2021 - 2022',
            location: 'Chennai, India',
            description: [
                'Provided APIs for mobile versions and handled client-side integration.',
                'Focused on writing fast, reusable code using JSX and JavaScript.',
                'Collaborated with the team to deliver efficient solutions.'
            ]
        },
        {
            company: 'Zoho Corporation',
            role: 'ZS Student',
            duration: '2020 - 2021',
            location: 'Chennai, India',
            description: [
                'Learned problem-solving and programming fundamentals in Java, Python, JS, and MySQL.',
                'Completed mini-projects to apply core concepts and data structures.'
            ]
        }
    ];

    const education = [
        {
            school: 'SRM Institute of Science and Technology',
            degree: 'Bachelor of Computer Application (BCA)',
            duration: '2023 - 2026 (Expected)',
            location: 'Chennai, India',
            description: [
                'Pursuing Computer Engineering via distance/online mode while working.',
                'Focusing on advanced computer science concepts and application development.'
            ]
        },
        {
            school: 'Sankar Polytechnic College',
            degree: 'Diploma in Civil Engineering',
            duration: '2017 - 2020',
            location: 'Tirunelveli, India',
            description: [
                'Specialized in building design, surveying, and structural engineering.',
                'Completed a major project on Apartment Build Construction (Design, Estimation, Blueprint).',
                'Proficient in AutoCAD, Revit, and 3D Max.'
            ]
        }
    ];

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                duration: 0.5,
                ease: "easeOut"
            }
        }),
        exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
    };

    return (
        <section id="experience" className="section experience-section">
            <div className="container">
                <h2 className="section-title">Career & Education</h2>

                {/* Tab Switcher */}
                <div className="tab-switcher">
                    <button
                        className={`tab-btn ${activeTab === 'work' ? 'active' : ''}`}
                        onClick={() => setActiveTab('work')}
                    >
                        <FaBriefcase className="tab-icon" />
                        <span>Where I've Worked</span>
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`}
                        onClick={() => setActiveTab('education')}
                    >
                        <FaGraduationCap className="tab-icon" />
                        <span>Education</span>
                    </button>
                    <div className={`tab-indicator ${activeTab}`} />
                </div>

                {/* Content */}
                <AnimatePresence mode="wait">
                    {activeTab === 'work' && (
                        <motion.div
                            key="work"
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="experience-grid"
                        >
                            {experiences.map((exp, index) => (
                                <motion.div
                                    key={index}
                                    custom={index}
                                    variants={cardVariants}
                                    className="experience-card"
                                >
                                    <div className="card-header">
                                        <div className="icon-wrapper work-icon">
                                            <FaBriefcase />
                                        </div>
                                        <div className="header-content">
                                            <h3 className="card-company">{exp.company}</h3>
                                            <h4 className="card-role">{exp.role}</h4>
                                        </div>
                                    </div>
                                    <div className="card-meta">
                                        <span className="meta-item">
                                            <FaCalendar className="meta-icon" />
                                            {exp.duration}
                                        </span>
                                        <span className="meta-item">
                                            <FaMapMarkerAlt className="meta-icon" />
                                            {exp.location}
                                        </span>
                                    </div>
                                    <ul className="card-description">
                                        {exp.description.map((desc, i) => (
                                            <li key={i}>{desc}</li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'education' && (
                        <motion.div
                            key="education"
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="experience-grid"
                        >
                            {education.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    custom={index}
                                    variants={cardVariants}
                                    className="experience-card education-card"
                                >
                                    <div className="card-header">
                                        <div className="icon-wrapper education-icon">
                                            <FaGraduationCap />
                                        </div>
                                        <div className="header-content">
                                            <h3 className="card-company">{edu.school}</h3>
                                            <h4 className="card-role">{edu.degree}</h4>
                                        </div>
                                    </div>
                                    <div className="card-meta">
                                        <span className="meta-item">
                                            <FaCalendar className="meta-icon" />
                                            {edu.duration}
                                        </span>
                                        <span className="meta-item">
                                            <FaMapMarkerAlt className="meta-icon" />
                                            {edu.location}
                                        </span>
                                    </div>
                                    <ul className="card-description">
                                        {edu.description.map((desc, i) => (
                                            <li key={i}>{desc}</li>
                                        ))}
                                    </ul>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default Experience;
