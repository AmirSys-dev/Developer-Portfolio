'use client';
import { motion } from 'framer-motion';
import styles from './CountdownTimer.module.css';
import { useState, useEffect } from 'react';

export default function CountdownTimer({ targetDate, label }) {
    const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const interval = setInterval(() => {
            const diff = new Date(targetDate) - new Date();
            if (diff > 0) {
                setTime({
                    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((diff / (1000 * 60)) % 60),
                    seconds: Math.floor((diff / 1000) % 60)
                });
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [targetDate]);

    return (
        <div className={styles.container}>
            {label && <div className={styles.label}>{label}</div>}
            <div className={styles.timer}>
                {Object.entries(time).map(([unit, value]) => (
                    <motion.div key={unit} className={styles.unit}>
                        <motion.span
                            className={styles.value}
                            key={value}
                            initial={{ y: -10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                        >
                            {String(value).padStart(2, '0')}
                        </motion.span>
                        <span className={styles.unitLabel}>{unit}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
