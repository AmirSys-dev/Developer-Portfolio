'use client';
import { motion } from 'framer-motion';
import styles from './TestimonialCard.module.css';

export default function TestimonialCard({ quote, author, role, avatar }) {
    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
        >
            <div className={styles.quote}>"{quote}"</div>
            <div className={styles.author}>
                {avatar && <img src={avatar} alt={author} className={styles.avatar} />}
                <div>
                    <div className={styles.name}>{author}</div>
                    <div className={styles.role}>{role}</div>
                </div>
            </div>
        </motion.div>
    );
}
