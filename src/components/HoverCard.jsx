'use client';
import { motion } from 'framer-motion';
import styles from './HoverCard.module.css';

export default function HoverCard({ title, subtitle, icon, children, className = '' }) {
    return (
        <motion.div
            className={`${styles.card} ${className}`}
            whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,224,255,0.15)' }}
            transition={{ duration: 0.3 }}
        >
            {icon && <div className={styles.icon}>{icon}</div>}
            <h3 className={styles.title}>{title}</h3>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            {children}
        </motion.div>
    );
}
