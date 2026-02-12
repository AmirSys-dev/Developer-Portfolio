'use client';
import { motion } from 'framer-motion';
import styles from './InfoCard.module.css';

export default function InfoCard({ title, value, icon, trend, trendValue }) {
    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5, boxShadow: '0 15px 30px rgba(0,224,255,0.15)' }}
        >
            <div className={styles.header}>
                {icon && <span className={styles.icon}>{icon}</span>}
                <span className={styles.title}>{title}</span>
            </div>
            <div className={styles.value}>{value}</div>
            {trend && (
                <div className={`${styles.trend} ${trend === 'up' ? styles.up : styles.down}`}>
                    {trend === 'up' ? '↑' : '↓'} {trendValue}
                </div>
            )}
        </motion.div>
    );
}
