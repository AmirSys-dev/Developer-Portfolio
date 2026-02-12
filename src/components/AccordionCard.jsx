'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './AccordionCard.module.css';

export default function AccordionCard({ title, children, defaultOpen = false }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className={styles.card}>
            <motion.button
                className={styles.header}
                onClick={() => setIsOpen(!isOpen)}
                whileTap={{ scale: 0.98 }}
            >
                <span>{title}</span>
                <motion.span
                    className={styles.icon}
                    animate={{ rotate: isOpen ? 180 : 0 }}
                >
                    ▼
                </motion.span>
            </motion.button>
            <motion.div
                className={styles.content}
                initial={false}
                animate={{
                    height: isOpen ? 'auto' : 0,
                    opacity: isOpen ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
            >
                <div className={styles.inner}>{children}</div>
            </motion.div>
        </div>
    );
}
