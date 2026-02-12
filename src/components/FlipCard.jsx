'use client';
import { motion } from 'framer-motion';
import styles from './FlipCard.module.css';
import { useState } from 'react';

export default function FlipCard({ front, back, className = '' }) {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className={`${styles.container} ${className}`}
            onClick={() => setIsFlipped(!isFlipped)}
        >
            <motion.div
                className={styles.card}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6 }}
            >
                <div className={styles.front}>{front}</div>
                <div className={styles.back}>{back}</div>
            </motion.div>
        </div>
    );
}
