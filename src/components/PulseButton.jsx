'use client';
import { motion } from 'framer-motion';
import styles from './PulseButton.module.css';

export default function PulseButton({ children, onClick, className = '' }) {
    return (
        <motion.button
            className={`${styles.button} ${className}`}
            onClick={onClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <span className={styles.pulse}></span>
            <span className={styles.pulse}></span>
            <span className={styles.content}>{children}</span>
        </motion.button>
    );
}
