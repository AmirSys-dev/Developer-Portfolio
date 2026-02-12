'use client';
import styles from './Marquee.module.css';
import { motion } from 'framer-motion';

const skills = [
    'FULLSTACK',
    'NODE.JS',
    'REACT',
    'NEXT.JS',
    'TELEGRAM BOT',
    'KUBERNETES',
    'DOCKER',
    'PTERODACTYL',
    'CEXISTORE'
];

export default function Marquee() {
    return (
        <div className={styles.marquee}>
            <motion.div
                className={styles.track}
                animate={{ x: [0, -1920] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
                {[...skills, ...skills, ...skills].map((skill, i) => (
                    <span key={i} className={styles.item}>
                        {skill} <span className={styles.dot}>●</span>
                    </span>
                ))}
            </motion.div>
        </div>
    );
}
