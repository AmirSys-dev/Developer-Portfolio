'use client';
import { motion } from 'framer-motion';
import styles from './StatCard.module.css';

export default function StatCard({ value, label, icon, trend }) {
    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
        >
            {icon && <div className={styles.icon}>{icon}</div>}
            <div className={styles.value}>{value}</div>
            <div className={styles.label}>{label}</div>
            {trend && (
                <div className={`${styles.trend} ${trend > 0 ? styles.up : styles.down}`}>
                    {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
                </div>
            )}
        </motion.div>
    );
}
