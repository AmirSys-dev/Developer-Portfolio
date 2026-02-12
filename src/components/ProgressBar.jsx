'use client';
import { motion } from 'framer-motion';
import styles from './ProgressBar.module.css';

export default function ProgressBar({ value, max = 100, label, showPercentage = true }) {
    const percentage = Math.min((value / max) * 100, 100);

    return (
        <div className={styles.container}>
            {label && <span className={styles.label}>{label}</span>}
            <div className={styles.track}>
                <motion.div
                    className={styles.fill}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                />
            </div>
            {showPercentage && <span className={styles.value}>{Math.round(percentage)}%</span>}
        </div>
    );
}
