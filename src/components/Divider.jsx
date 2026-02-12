'use client';
import { motion } from 'framer-motion';
import styles from './Divider.module.css';

export default function Divider({ text, animated = true }) {
    return (
        <div className={styles.divider}>
            <motion.div
                className={styles.line}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            />
            {text && <span className={styles.text}>{text}</span>}
            <motion.div
                className={styles.line}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
            />
        </div>
    );
}
