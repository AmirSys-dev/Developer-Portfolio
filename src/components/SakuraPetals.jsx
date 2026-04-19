'use client';
import { useEffect, useState } from 'react';
import styles from './SakuraPetals.module.css';

export default function SakuraPetals() {
    const [petals, setPetals] = useState([]);

    useEffect(() => {
        const generated = Array.from({ length: 20 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 8,
            duration: 6 + Math.random() * 8,
            size: 8 + Math.random() * 14,
            drift: -30 + Math.random() * 60,
            rotation: Math.random() * 360,
            opacity: 0.3 + Math.random() * 0.5,
        }));
        setPetals(generated);
    }, []);

    if (petals.length === 0) return null;

    return (
        <div className={styles.container} aria-hidden="true">
            {petals.map((petal) => (
                <div
                    key={petal.id}
                    className={styles.petal}
                    style={{
                        left: `${petal.left}%`,
                        animationDelay: `${petal.delay}s`,
                        animationDuration: `${petal.duration}s`,
                        '--drift': `${petal.drift}px`,
                        '--rotation': `${petal.rotation}deg`,
                        '--size': `${petal.size}px`,
                        opacity: petal.opacity,
                    }}
                />
            ))}
        </div>
    );
}
