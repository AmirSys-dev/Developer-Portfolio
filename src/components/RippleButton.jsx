'use client';
import { motion } from 'framer-motion';
import styles from './RippleButton.module.css';
import { useState } from 'react';

export default function RippleButton({ children, onClick }) {
    const [ripples, setRipples] = useState([]);

    const handleClick = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const ripple = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            id: Date.now()
        };
        setRipples(prev => [...prev, ripple]);
        setTimeout(() => setRipples(prev => prev.filter(r => r.id !== ripple.id)), 600);
        onClick?.();
    };

    return (
        <motion.button
            className={styles.button}
            onClick={handleClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            {ripples.map(ripple => (
                <span
                    key={ripple.id}
                    className={styles.ripple}
                    style={{ left: ripple.x, top: ripple.y }}
                />
            ))}
            <span className={styles.content}>{children}</span>
        </motion.button>
    );
}
