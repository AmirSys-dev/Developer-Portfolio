'use client';
import styles from './Stats.module.css';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Code2, MessageSquare, Users, Zap } from 'lucide-react';
import TiltCard from './TiltCard';

const stats = [
    { label: 'Projects Built', value: 99, suffix: '+', icon: Code2 },
    { label: 'Google-Tier Skills', value: 100, suffix: '%', icon: Zap },
    { label: 'Badminton Matches', value: 500, suffix: '+', icon: Users },
    { label: 'Hours Coding', value: 10000, suffix: '+', icon: MessageSquare }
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
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <TiltCard
                            key={stat.label}
                            className={styles.card}
                            delay={i * 0.1}
                        >
                            <div className={styles.iconWrap}>
                                <Icon size={22} />
                            </div>
                            <div className={styles.value}>
                                <CountUp end={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className={styles.label}>{stat.label}</div>
                        </TiltCard>
                    );
                })}
            </div>
        </section>
    );
}
