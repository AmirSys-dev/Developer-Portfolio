'use client';
import { motion } from 'framer-motion';
import styles from './Timeline.module.css';

export default function Timeline({ items }) {
    return (
        <div className={styles.timeline}>
            {items.map((item, i) => (
                <motion.div
                    key={i}
                    className={styles.item}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                >
                    <div className={styles.marker}>
                        <div className={styles.dot} />
                        {i < items.length - 1 && <div className={styles.line} />}
                    </div>
                    <div className={styles.content}>
                        <span className={styles.date}>{item.date}</span>
                        <h4 className={styles.title}>{item.title}</h4>
                        {item.description && <p className={styles.desc}>{item.description}</p>}
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
