'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './AnimatedCounter.module.css';

export default function AnimatedCounter({
    end,
    duration = 2,
    suffix = '',
    prefix = ''
}) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });
    const countRef = useRef(0);

    useEffect(() => {
        if (!isInView) return;

        const startTime = Date.now();
        const endValue = typeof end === 'string' ? parseFloat(end) : end;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / (duration * 1000), 1);

            // Easing function for smooth animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = easeOutQuart * endValue;

            setCount(currentValue);
            countRef.current = currentValue;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isInView, end, duration]);

    const displayValue = Number.isInteger(end)
        ? Math.round(count)
        : count.toFixed(1);

    return (
        <motion.span
            ref={ref}
            className={styles.counter}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
            {prefix}{displayValue}{suffix}
        </motion.span>
    );
}
