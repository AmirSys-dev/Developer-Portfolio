'use client';
import { motion } from 'framer-motion';
import styles from './OrbitingElements.module.css';

export default function OrbitingElements({ items = ['⚛️', '🚀', '💻'], size = 200 }) {
    return (
        <div className={styles.container} style={{ width: size, height: size }}>
            {items.map((item, i) => (
                <motion.div
                    key={i}
                    className={styles.orbit}
                    style={{
                        width: size,
                        height: size,
                    }}
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 10 + i * 3,
                        repeat: Infinity,
                        ease: 'linear'
                    }}
                >
                    <span
                        className={styles.item}
                        style={{
                            top: 0,
                            left: '50%',
                            transform: 'translateX(-50%)'
                        }}
                    >
                        {item}
                    </span>
                </motion.div>
            ))}
        </div>
    );
}
