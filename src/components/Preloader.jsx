'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Preloader.module.css';

const loadingStages = [
    'INITIALIZING SYSTEM...',
    'LOADING COMPONENTS...',
    'PREPARING EXPERIENCE...',
    'ALMOST READY...'
];

export default function Preloader() {
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const [stageIndex, setStageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                const newProgress = prev + Math.random() * 12;

                // Update stage based on progress
                if (newProgress > 25 && stageIndex === 0) setStageIndex(1);
                if (newProgress > 50 && stageIndex === 1) setStageIndex(2);
                if (newProgress > 75 && stageIndex === 2) setStageIndex(3);

                if (newProgress >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setLoading(false), 800);
                    return 100;
                }
                return newProgress;
            });
        }, 80);

        return () => clearInterval(interval);
    }, [stageIndex]);

    const circumference = 2 * Math.PI * 120;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <AnimatePresence mode="wait">
            {loading && (
                <motion.div
                    className={styles.preloader}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Animated Background Grid */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'radial-gradient(circle at 50% 50%, rgba(0, 105, 148, 0.05) 0%, transparent 70%)',
                        opacity: 0.6
                    }}>
                        {[...Array(20)].map((_, i) => (
                            <motion.div
                                key={i}
                                style={{
                                    position: 'absolute',
                                    width: '3px',
                                    height: '3px',
                                    background: '#006994',
                                    borderRadius: '50%',
                                    opacity: 0.4
                                }}
                                initial={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                    opacity: 0
                                }}
                                animate={{
                                    opacity: [0, 0.4, 0],
                                    scale: [0, 1.5, 0]
                                }}
                                transition={{
                                    duration: 2 + Math.random() * 2,
                                    repeat: Infinity,
                                    delay: Math.random() * 2
                                }}
                            />
                        ))}
                    </div>

                    <div className={styles.content}>
                        {/* Circular Progress Ring */}
                        <div style={{ position: 'relative', width: '280px', height: '280px', margin: '0 auto' }}>
                            {/* Outer glow ring */}
                            <motion.div
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    borderRadius: '50%',
                                    background: 'radial-gradient(circle, rgba(0, 224, 255, 0.1) 0%, transparent 70%)',
                                }}
                                animate={{
                                    scale: [1, 1.1, 1],
                                    opacity: [0.3, 0.6, 0.3]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: 'easeInOut'
                                }}
                            />

                            {/* SVG Circle */}
                            <svg width="280" height="280" style={{ transform: 'rotate(-90deg)' }}>
                                {/* Background circle */}
                                <circle
                                    cx="140"
                                    cy="140"
                                    r="120"
                                    stroke="rgba(0, 105, 148, 0.1)"
                                    strokeWidth="8"
                                    fill="none"
                                />
                                {/* Progress circle */}
                                <motion.circle
                                    cx="140"
                                    cy="140"
                                    r="120"
                                    stroke="url(#gradient)"
                                    strokeWidth="8"
                                    fill="none"
                                    strokeLinecap="round"
                                    style={{
                                        strokeDasharray: circumference,
                                        strokeDashoffset: strokeDashoffset
                                    }}
                                    initial={{ strokeDashoffset: circumference }}
                                    animate={{ strokeDashoffset }}
                                    transition={{ duration: 0.3 }}
                                />
                                <defs>
                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#00E0FF" />
                                        <stop offset="100%" stopColor="#006994" />
                                    </linearGradient>
                                </defs>
                            </svg>

                            {/* Center Content */}
                            <div style={{
                                position: 'absolute',
                                inset: 0,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px'
                            }}>
                                <motion.div
                                    style={{
                                        fontFamily: 'var(--font-display)',
                                        fontSize: '4rem',
                                        fontWeight: 900,
                                        color: '#006994',
                                        letterSpacing: '0.1em'
                                    }}
                                >
                                    {Math.floor(progress)}%
                                </motion.div>
                                <motion.div
                                    style={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: '0.75rem',
                                        color: '#5A7B8C',
                                        letterSpacing: '0.2em',
                                        textTransform: 'uppercase',
                                        fontWeight: 600
                                    }}
                                    key={stageIndex}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                >
                                    {loadingStages[stageIndex]}
                                </motion.div>
                            </div>
                        </div>

                        {/* Name with Glitch Effect */}
                        <div style={{ position: 'relative', marginTop: '40px' }}>
                            <motion.div
                                style={{
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 'clamp(2rem, 6vw, 3.5rem)',
                                    fontWeight: 900,
                                    color: '#0B1215',
                                    letterSpacing: '0.2em',
                                    textAlign: 'center',
                                    position: 'relative'
                                }}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                {/* Glitch layers - subtle for light theme */}
                                <motion.span
                                    style={{
                                        position: 'absolute',
                                        left: 0,
                                        color: '#00E0FF',
                                        opacity: 0.7,
                                        mixBlendMode: 'multiply'
                                    }}
                                    animate={{
                                        x: [-2, 2, -2],
                                        opacity: [0.7, 0, 0.7]
                                    }}
                                    transition={{
                                        duration: 0.2,
                                        repeat: Infinity,
                                        repeatDelay: 2
                                    }}
                                >
                                    AMIRUDDIN
                                </motion.span>
                                <span>AMIRUDDIN</span>
                            </motion.div>

                            <motion.div
                                style={{
                                    fontFamily: 'var(--font-body)',
                                    fontSize: 'clamp(0.75rem, 1.5vw, 0.9rem)',
                                    color: '#5A7B8C',
                                    letterSpacing: '0.4em',
                                    textAlign: 'center',
                                    marginTop: '10px',
                                    fontWeight: 600,
                                    textTransform: 'uppercase'
                                }}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                FULLSTACK DEVELOPER
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
