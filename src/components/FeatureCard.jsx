'use client';
import { motion } from 'framer-motion';
import styles from './FeatureCard.module.css';

export default function FeatureCard({ icon, title, description, gradient = false }) {
    return (
        <motion.div
            className={`${styles.card} ${gradient ? styles.gradient : ''}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, scale: 1.02 }}
        >
            <div className={styles.iconWrap}>{icon}</div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.desc}>{description}</p>
        </motion.div>
    );
}
