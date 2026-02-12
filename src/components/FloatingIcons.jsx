'use client';
import { motion } from 'framer-motion';
import styles from './FloatingIcons.module.css';

const icons = ['⚛️', '🚀', '💻', '🎯', '⚡', '🔧', '📊', '🌐'];

export default function FloatingIcons() {
    return (
        <div className={styles.container}>
            {icons.map((icon, i) => (
                <motion.div
                    key={i}
                    className={styles.icon}
                    initial={{
                        x: Math.random() * 100 - 50,
                        y: Math.random() * 100 - 50,
                        opacity: 0
                    }}
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.3, 0.6, 0.3],
                        rotate: [0, 10, -10, 0]
                    }}
                    transition={{
                        duration: 4 + Math.random() * 2,
                        repeat: Infinity,
                        delay: i * 0.3
                    }}
                    style={{
                        left: `${10 + i * 12}%`,
                        top: `${20 + (i % 3) * 25}%`
                    }}
                >
                    {icon}
                </motion.div>
            ))}
        </div>
    );
}
