'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './ParallaxSection.module.css';
import { useRef } from 'react';

export default function ParallaxSection({ children, speed = 0.5, className = '' }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start']
    });

    const y = useTransform(scrollYProgress, [0, 1], [100 * speed, -100 * speed]);

    return (
        <motion.div
            ref={ref}
            className={`${styles.section} ${className}`}
            style={{ y }}
        >
            {children}
        </motion.div>
    );
}
