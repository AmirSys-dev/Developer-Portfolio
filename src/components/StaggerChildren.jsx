'use client';
import { motion } from 'framer-motion';
import styles from './StaggerChildren.module.css';

export default function StaggerChildren({ children, delay = 0.1, className = '' }) {
    return (
        <motion.div
            className={`${styles.container} ${className}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
                visible: {
                    transition: {
                        staggerChildren: delay
                    }
                }
            }}
        >
            {Array.isArray(children) ? children.map((child, i) => (
                <motion.div
                    key={i}
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 }
                    }}
                >
                    {child}
                </motion.div>
            )) : children}
        </motion.div>
    );
}
