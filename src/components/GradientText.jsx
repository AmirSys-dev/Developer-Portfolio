'use client';
import { motion } from 'framer-motion';
import styles from './GradientText.module.css';

export default function GradientText({
    children,
    className = '',
    animate = true,
    colors = ['#00E0FF', '#006994', '#00A3D9', '#00E0FF']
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
