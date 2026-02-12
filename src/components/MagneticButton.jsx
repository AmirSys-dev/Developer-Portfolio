'use client';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './MagneticButton.module.css';

export default function MagneticButton({
    children,
    className = '',
    strength = 0.3,
    onClick
}) {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const x = (clientX - left - width / 2) * strength;
        const y = (clientY - top - height / 2) * strength;
        setPosition({ x, y });
    };

    const reset = () => setPosition({ x: 0, y: 0 });

    return (
        <motion.button
            ref={ref}
            className={`${styles.magneticButton} ${className}`}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            onClick={onClick}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: 'spring', stiffness: 150, damping: 15 }}
        >
            {children}
        </motion.button>
    );
}
