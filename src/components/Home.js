import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
    const name = "Prashant Lakhlan";
    const tagline = "Creative Developer & UI/UX Designer";

    const sentenceVariants = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                delay: 0.5,
                staggerChildren: 0.04,
            },
        },
    };

    const letterVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section id="home" className="home-section">
            <video
                className="background-video"
                src="/Video.mp4"
                autoPlay
                loop
                muted
                playsInline
            />
            <div className="video-overlay" />
            <div className="home-content">
                <motion.h1
                    variants={sentenceVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {name.split("").map((char, index) => (
                        <motion.span key={char + "-" + index} variants={letterVariants}>
                            {char}
                        </motion.span>
                    ))}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                >
                    {tagline}
                </motion.p>
            </div>
        </section>
    );
};

export default Home;
