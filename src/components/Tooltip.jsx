'use client';
import { motion } from 'framer-motion';
import styles from './Tooltip.module.css';
import { useState } from 'react';

export default function Tooltip({ children, content, position = 'top' }) {
    const [show, setShow] = useState(false);

    return (
        <div
            className={styles.container}
            onMouseEnter={() => setShow(true)}
            onMouseLeave={() => setShow(false)}
        >
            {children}
            <motion.div
                className={`${styles.tooltip} ${styles[position]}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.8 }}
                transition={{ duration: 0.15 }}
            >
                {content}
            </motion.div>
        </div>
    );
}
