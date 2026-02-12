'use client';
import { motion } from 'framer-motion';
import styles from './AnimatedSection.module.css';

export default function AnimatedSection({ children, direction = 'up', className = '' }) {
    const directions = {
        up: { y: 50, x: 0 },
        down: { y: -50, x: 0 },
        left: { x: 50, y: 0 },
        right: { x: -50, y: 0 }
    };

    return (
        <motion.section
            className={`${styles.section} ${className}`}
            initial={{ opacity: 0, ...directions[direction] }}
            whileInView={{ opacity: 1, y: 0, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
        >
            {children}
        </motion.section>
    );
}
