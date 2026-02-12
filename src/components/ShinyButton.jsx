'use client';
import { motion } from 'framer-motion';
import styles from './ShinyButton.module.css';

export default function ShinyButton({ children, onClick }) {
    return (
        <motion.button
            className={styles.button}
            onClick={onClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            <span className={styles.shine}></span>
            <span className={styles.content}>{children}</span>
        </motion.button>
    );
}
