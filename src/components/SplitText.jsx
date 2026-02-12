'use client';
import { motion } from 'framer-motion';
import styles from './SplitText.module.css';

export default function SplitText({ text, delay = 0 }) {
    const chars = text.split('');

    return (
        <span className={styles.container}>
            {chars.map((char, i) => (
                <motion.span
                    key={i}
                    className={styles.char}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        delay: delay + i * 0.03,
                        duration: 0.4,
                        ease: 'easeOut'
                    }}
                >
                    {char === ' ' ? '\u00A0' : char}
                </motion.span>
            ))}
        </span>
    );
}
