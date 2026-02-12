'use client';
import { motion } from 'framer-motion';
import styles from './Chip.module.css';

export default function Chip({ children, onRemove, icon }) {
    return (
        <motion.span
            className={styles.chip}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.05 }}
        >
            {icon && <span className={styles.icon}>{icon}</span>}
            {children}
            {onRemove && (
                <button className={styles.remove} onClick={onRemove}>×</button>
            )}
        </motion.span>
    );
}
