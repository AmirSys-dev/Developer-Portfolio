'use client';
import { motion } from 'framer-motion';
import styles from './Avatar.module.css';

export default function Avatar({ src, alt, size = 48, status, border = true }) {
    return (
        <motion.div
            className={`${styles.avatar} ${border ? styles.border : ''}`}
            style={{ width: size, height: size }}
            whileHover={{ scale: 1.1 }}
        >
            <img src={src} alt={alt} className={styles.image} />
            {status && <span className={`${styles.status} ${styles[status]}`} />}
        </motion.div>
    );
}
