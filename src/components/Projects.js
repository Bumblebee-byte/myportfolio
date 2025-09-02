import React from 'react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.3 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const projectsData = [
    { id: 1, title: 'Admin Panel for Burger King', desc: 'A secure internal tool for managing marketing campaigns with QR code generation.', img: '/project1.jpg' },
    { id: 2, title: 'React Task Management App', desc: 'An app for efficient task tracking and organization with a user-friendly UI.', img: '/project2.jpg' },
    { id: 3, title: 'Maze Solving Gaming App', desc: 'An interactive game using various pathfinding algorithms like DFS and BFS.', img: '/project3.jpg' },
];

const Projects = () => {
    return (
        <section id="projects">
            <FadeIn>
                <h2>My Projects</h2>
            </FadeIn>
            <motion.div
                className="projects-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
            >
                {projectsData.map((project) => (
                    <motion.div key={project.id} variants={itemVariants} className="project-card">
                        <div className="project-image-container">
                            <img src={project.img} alt={project.title} className="project-image" />
                        </div>
                        <div className="project-info">
                            <h3>{project.title}</h3>
                            <p>{project.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Projects;
