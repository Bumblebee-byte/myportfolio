import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Instagram, Smartphone } from 'lucide-react';
import FadeIn from './FadeIn';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <FadeIn>
                <h2>Get In Touch</h2>
                <p className="contact-text">
                    I'm currently looking to join a cross-functional team that values improving people's lives
                    through accessible design. Have a project in mind? Let's connect.
                </p>
                <motion.a
                    href="mailto:Prashantlakhlan89@gmail.com"
                    className="contact-email"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    prashantlakhlan89@gmail.com
                </motion.a>
                <div className="social-links">
                    <motion.a
                        href="https://www.linkedin.com/in/prashant-lakhlan/"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2, y: -5, rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5, type: 'spring' }}
                    >
                        <Linkedin size={24} />
                    </motion.a>

                    <motion.a
                        href="https://wa.me/917988823880"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2, y: -5, rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5, type: 'spring' }}
                    >
                        <Smartphone size={24} />
                    </motion.a>

                    <motion.a
                        href="https://www.instagram.com/prashant_lakhlan"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2, y: -5, rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5, type: 'spring' }}
                    >
                        <Instagram size={24} />
                    </motion.a>
                </div>
            </FadeIn>
        </section>
    );
};

export default Contact;
