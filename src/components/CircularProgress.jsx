'use client';
import { motion } from 'framer-motion';
import styles from './CircularProgress.module.css';

export default function CircularProgress({ value, size = 100, strokeWidth = 8, label }) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div className={styles.container} style={{ width: size, height: size }}>
            <svg width={size} height={size}>
                <circle
                    className={styles.bg}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                />
                <motion.circle
                    className={styles.progress}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    whileInView={{ strokeDashoffset: offset }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                />
            </svg>
            <div className={styles.label}>
                <span className={styles.value}>{value}%</span>
                {label && <span className={styles.text}>{label}</span>}
            </div>
        </div>
    );
}
