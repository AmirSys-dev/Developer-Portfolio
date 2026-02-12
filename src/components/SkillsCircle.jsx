'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './SkillsCircle.module.css';

export default function SkillsCircle({ skill, percentage, color = 'var(--color-primary)' }) {
    const [progress, setProgress] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [hasAnimated, setHasAnimated] = useState(false);

    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    useEffect(() => {
        if (isInView && !hasAnimated) {
            setHasAnimated(true);
            let startTime;
            let animationFrame;

            const animate = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const elapsed = timestamp - startTime;
                const duration = 1500;
                const progress = Math.min(elapsed / duration, 1);

                setProgress(percentage * progress);

                if (progress < 1) {
                    animationFrame = requestAnimationFrame(animate);
                }
            };

            animationFrame = requestAnimationFrame(animate);

            return () => {
                if (animationFrame) {
                    cancelAnimationFrame(animationFrame);
                }
            };
        }
    }, [isInView, percentage, hasAnimated]);

    return (
        <motion.div
            ref={ref}
            className={styles.skillCircle}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
        >
            <svg width="160" height="160" className={styles.svg}>
                <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="rgba(0, 105, 148, 0.1)"
                    strokeWidth="12"
                />
                <motion.circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    transform="rotate(-90 80 80)"
                    style={{
                        filter: 'drop-shadow(0 0 8px rgba(0, 105, 148, 0.6))'
                    }}
                />
            </svg>
            <div className={styles.content}>
                <div className={styles.percentage}>{Math.round(progress)}%</div>
                <div className={styles.skill}>{skill}</div>
            </div>
        </motion.div>
    );
}
