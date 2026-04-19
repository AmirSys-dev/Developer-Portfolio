'use client';
import { motion } from 'framer-motion';
import styles from './TiltCard.module.css';
import { useRef, useState, useCallback } from 'react';

export default function TiltCard({ children, className = '', delay = 0 }) {
    const ref = useRef(null);
    const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

    const handleMouseMove = useCallback((e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        const percX = ((e.clientX - rect.left) / rect.width) * 100;
        const percY = ((e.clientY - rect.top) / rect.height) * 100;

        ref.current.style.transform = `
            perspective(800px)
            rotateX(${-y / 15}deg)
            rotateY(${x / 15}deg)
            scale3d(1.03, 1.03, 1.03)
        `;

        setGlare({ x: percX, y: percY, active: true });
    }, []);

    const handleMouseLeave = useCallback(() => {
        if (!ref.current) return;
        ref.current.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        setGlare({ x: 50, y: 50, active: false });
    }, []);

    return (
        <motion.div
            ref={ref}
            className={`${styles.card} ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, y: 30, rotate: -1 + Math.random() * 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.6,
                delay,
                ease: [0.16, 1, 0.3, 1]
            }}
        >
            {children}
            {glare.active && (
                <div
                    className={styles.glare}
                    style={{
                        background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,183,197,0.25) 0%, transparent 60%)`,
                    }}
                />
            )}
        </motion.div>
    );
}
