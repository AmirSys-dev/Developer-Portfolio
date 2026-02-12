'use client';
import styles from './Stats.module.css';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const stats = [
    { label: 'Lines of Code', value: 33000, suffix: '+' },
    { label: 'Messages Processed', value: 2000000, suffix: '+' },
    { label: 'Team Members', value: 3, suffix: '' },
    { label: 'Years Old', value: 15, suffix: '' }
];

function CountUp({ end, duration = 2, suffix = '' }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        let start = 0;
        const increment = end / (duration * 60);
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 1000 / 60);

        return () => clearInterval(timer);
    }, [end, duration, isInView]);

    return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function Stats() {
    return (
        <section className={styles.stats}>
            <div className={styles.grid}>
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        className={styles.card}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.8,
                            delay: i * 0.15,
                            ease: [0.25, 0.1, 0.25, 1]
                        }}
                        whileHover={{
                            y: -10,
                            scale: 1.02,
                            transition: { duration: 0.2 }
                        }}
                    >
                        <motion.div
                            className={styles.value}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15 + 0.3, type: 'spring', stiffness: 200 }}
                        >
                            <CountUp end={stat.value} suffix={stat.suffix} />
                        </motion.div>
                        <div className={styles.label}>{stat.label}</div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
