'use client';
import { motion } from 'framer-motion';
import styles from './HighlightText.module.css';

export default function HighlightText({ children, color = 'var(--color-accent)' }) {
    return (
        <motion.span
            className={styles.highlight}
            style={{ '--highlight-color': color }}
            initial={{ backgroundSize: '0% 100%' }}
            whileInView={{ backgroundSize: '100% 100%' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
        >
            {children}
        </motion.span>
    );
}
