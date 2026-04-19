'use client';
import { motion } from 'framer-motion';
import styles from './NeonBorder.module.css';

export default function NeonBorder({ children, color = '#E84393', className = '' }) {
    return (
        <motion.div
            className={`${styles.container} ${className}`}
            style={{ '--neon-color': color }}
            whileHover={{ boxShadow: `0 0 30px ${color}50` }}
        >
            <div className={styles.border}></div>
            {children}
        </motion.div>
    );
}
