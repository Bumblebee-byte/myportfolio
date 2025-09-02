import React from 'react';
import { motion } from 'framer-motion';

const SkillBubble = ({ icon, name }) => {
    return (
        <motion.div
            className="skill-bubble"
            whileHover={{ scale: 1.15, zIndex: 10 }}
            whileTap={{ scale: 0.95 }}
            drag
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0.7}
        >
            <div className="skill-icon">{icon}</div>
            <span>{name}</span>
        </motion.div>
    );
};

export default SkillBubble;
