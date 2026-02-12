'use client';
import { motion } from 'framer-motion';
import styles from './WaveText.module.css';

export default function WaveText({ text, className = '' }) {
    return (
        <span className={`${styles.container} ${className}`}>
            {text.split('').map((char, i) => (
                <motion.span
                    key={i}
                    className={styles.char}
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.05
                    }}
                >
                    {char === ' ' ? '\u00A0' : char}
                </motion.span>
            ))}
        </span>
    );
}
