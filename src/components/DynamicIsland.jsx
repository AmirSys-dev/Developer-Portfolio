'use client';
import styles from './DynamicIsland.module.css';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const statusMessages = [
    'Available for work',
    'Building Cexistore',
    'Writing code...',
    'CTO @ Cexistore'
];

export default function DynamicIsland() {
    const [expanded, setExpanded] = useState(false);
    const [currentStatus, setCurrentStatus] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStatus(prev => (prev + 1) % statusMessages.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const expandedWidth = isMobile ? Math.min(window.innerWidth - 40, 340) : 340;
    const compactWidth = isMobile ? 160 : 180;

    return (
        <>
            <motion.div
                className={styles.island}
                onClick={() => setExpanded(!expanded)}
                animate={{
                    width: expanded ? expandedWidth : compactWidth,
                    height: expanded ? 200 : 38,
                    borderRadius: expanded ? 24 : 20
                }}
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
            >
                <AnimatePresence mode="wait">
                    {!expanded ? (
                        <motion.div
                            key="compact"
                            className={styles.compact}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <span className={styles.dot}></span>
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={currentStatus}
                                    className={styles.status}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {statusMessages[currentStatus]}
                                </motion.span>
                            </AnimatePresence>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="expanded"
                            className={styles.expanded}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <div className={styles.header}>
                                <img src="/images/amir.jpg" alt="Amiruddin" className={styles.avatar} />
                                <div className={styles.info}>
                                    <span className={styles.name}>Amiruddin</span>
                                    <span className={styles.role}>CTO @ Cexistore</span>
                                </div>
                            </div>

                            <div className={styles.actions}>
                                <a href="mailto:cexistoreteam@gmail.com" className={styles.action} onClick={e => e.stopPropagation()}>
                                    <span className={styles.actionIcon}>✉️</span>
                                    <span>Email</span>
                                </a>
                                <a href="tel:+601171341399" className={styles.action} onClick={e => e.stopPropagation()}>
                                    <span className={styles.actionIcon}>📞</span>
                                    <span>Call</span>
                                </a>
                            </div>

                            <div className={styles.footer}>
                                <span className={styles.location}>📍 Malaysia</span>
                                <span className={styles.availability}>🟢 Available</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
            {expanded && <div className={styles.overlay} onClick={() => setExpanded(false)} />}
        </>
    );
}
