import React from 'react';
import { motion } from 'framer-motion';

const FadeIn = ({ children }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
            {children}
        </motion.div>
    );
};

export default FadeIn;
