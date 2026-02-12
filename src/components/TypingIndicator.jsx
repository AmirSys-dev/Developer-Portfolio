'use client';
import { motion } from 'framer-motion';
import styles from './TypingIndicator.module.css';

export default function TypingIndicator() {
    return (
        <div className={styles.container}>
            {[0, 1, 2].map(i => (
                <motion.span
                    key={i}
                    className={styles.dot}
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.15
                    }}
                />
            ))}
        </div>
    );
}
