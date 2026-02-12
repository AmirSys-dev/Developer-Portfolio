'use client';
import { motion } from 'framer-motion';
import styles from './TiltCard.module.css';
import { useRef } from 'react';

export default function TiltCard({ children, className = '' }) {
    const ref = useRef(null);

    const handleMouseMove = (e) => {
        const rect = ref.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        ref.current.style.transform = `
            perspective(1000px) 
            rotateX(${-y / 20}deg) 
            rotateY(${x / 20}deg)
            scale3d(1.02, 1.02, 1.02)
        `;
    };

    const handleMouseLeave = () => {
        ref.current.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    };

    return (
        <motion.div
            ref={ref}
            className={`${styles.card} ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            {children}
        </motion.div>
    );
}
