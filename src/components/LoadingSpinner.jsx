'use client';
import { motion } from 'framer-motion';
import styles from './LoadingSpinner.module.css';

export default function LoadingSpinner({ size = 40, color = 'var(--color-accent)' }) {
    return (
        <motion.div
            className={styles.spinner}
            style={{ width: size, height: size, borderColor: color }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
    );
}
