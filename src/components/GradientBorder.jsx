'use client';
import { motion } from 'framer-motion';
import styles from './GradientBorder.module.css';

export default function GradientBorder({ children, className = '' }) {
    return (
        <div className={`${styles.wrapper} ${className}`}>
            <motion.div
                className={styles.gradient}
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />
            <div className={styles.content}>{children}</div>
        </div>
    );
}
