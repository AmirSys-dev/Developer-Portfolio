'use client';
import { motion } from 'framer-motion';
import styles from './GlowButton.module.css';

export default function GlowButton({ children, onClick, variant = 'primary' }) {
    return (
        <motion.button
            className={`${styles.button} ${styles[variant]}`}
            onClick={onClick}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px currentColor' }}
            whileTap={{ scale: 0.95 }}
        >
            {children}
        </motion.button>
    );
}
