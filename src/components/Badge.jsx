'use client';
import { motion } from 'framer-motion';
import styles from './Badge.module.css';

export default function Badge({ children, variant = 'default', pulse = false }) {
    return (
        <motion.span
            className={`${styles.badge} ${styles[variant]} ${pulse ? styles.pulse : ''}`}
            whileHover={{ scale: 1.05 }}
        >
            {children}
        </motion.span>
    );
}
