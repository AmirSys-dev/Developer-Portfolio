'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './RevealText.module.css';

export default function RevealText({ text, delay = 0 }) {
    const [isVisible, setIsVisible] = useState(false);
    const words = text.split(' ');

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), delay * 1000);
        return () => clearTimeout(timer);
    }, [delay]);

    return (
        <span className={styles.container}>
            <AnimatePresence>
                {isVisible && words.map((word, i) => (
                    <motion.span
                        key={i}
                        className={styles.word}
                        initial={{ opacity: 0, y: 20, rotateX: -90 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        transition={{ delay: i * 0.08, duration: 0.5 }}
                    >
                        {word}&nbsp;
                    </motion.span>
                ))}
            </AnimatePresence>
        </span>
    );
}
