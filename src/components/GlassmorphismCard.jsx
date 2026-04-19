'use client';
import styles from './GlassmorphismCard.module.css';
import { motion } from 'framer-motion';

export default function GlassmorphismCard({
    children,
    className = '',
    hover = true
}) {
    return (
        <motion.div
            className={`${styles.card} ${className}`}
            whileHover={hover ? {
                scale: 1.02,
                boxShadow: '0 25px 50px rgba(232, 67, 147, 0.15)'
            } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            <div className={styles.glare} />
            {children}
        </motion.div>
    );
}
