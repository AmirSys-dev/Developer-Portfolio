'use client';
import { motion } from 'framer-motion';
import styles from './GradientText.module.css';

export default function GradientText({
    children,
    className = '',
    animate = true,
    colors = ['#0071E3', '#00D4FF', '#5E5CE6', '#0071E3']
}) {
    const gradientStyle = {
        backgroundImage: `linear-gradient(90deg, ${colors.join(', ')})`,
        backgroundSize: animate ? '200% auto' : '100% auto',
    };

    return (
        <motion.span
            className={`${styles.gradientText} ${className}`}
            style={gradientStyle}
            animate={animate ? {
                backgroundPosition: ['0% center', '200% center']
            } : {}}
            transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear'
            }}
        >
            {children}
        </motion.span>
    );
}
