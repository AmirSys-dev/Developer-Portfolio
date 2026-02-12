'use client';
import { motion } from 'framer-motion';
import styles from './HoverReveal.module.css';
import { useState } from 'react';

export default function HoverReveal({ children, revealContent }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className={styles.container}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <motion.div
                className={styles.main}
                animate={{ filter: isHovered ? 'blur(4px)' : 'blur(0)' }}
            >
                {children}
            </motion.div>
            <motion.div
                className={styles.reveal}
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 1 : 0 }}
            >
                {revealContent}
            </motion.div>
        </div>
    );
}
