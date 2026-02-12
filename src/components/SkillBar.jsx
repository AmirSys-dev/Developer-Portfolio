'use client';
import styles from './SkillBar.module.css';
import { motion } from 'framer-motion';

export default function SkillBar({ skill, level, icon }) {
    return (
        <div className={styles.skill}>
            <div className={styles.header}>
                {icon && <span className={styles.icon}>{icon}</span>}
                <span className={styles.name}>{skill}</span>
                <span className={styles.level}>{level}%</span>
            </div>
            <div className={styles.track}>
                <motion.div
                    className={styles.fill}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                />
            </div>
        </div>
    );
}
