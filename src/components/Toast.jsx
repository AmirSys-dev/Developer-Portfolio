'use client';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Toast.module.css';
import { useState, useEffect } from 'react';

export default function Toast({ message, type = 'info', duration = 3000, onClose }) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            onClose?.();
        }, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className={`${styles.toast} ${styles[type]}`}
                    initial={{ opacity: 0, y: 50, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, x: '-50%' }}
                    exit={{ opacity: 0, y: 50, x: '-50%' }}
                >
                    {message}
                </motion.div>
            )}
        </AnimatePresence>
    );
}
