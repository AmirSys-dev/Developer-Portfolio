'use client';
import { motion } from 'framer-motion';
import styles from './SpotlightCard.module.css';
import { useRef } from 'react';

export default function SpotlightCard({ children, className = '' }) {
    const ref = useRef(null);

    const handleMouseMove = (e) => {
        const rect = ref.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        ref.current.style.setProperty('--mouse-x', `${x}px`);
        ref.current.style.setProperty('--mouse-y', `${y}px`);
    };

    return (
        <motion.div
            ref={ref}
            className={`${styles.card} ${className}`}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            {children}
        </motion.div>
    );
}
