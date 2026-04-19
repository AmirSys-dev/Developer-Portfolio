'use client';
import { motion } from 'framer-motion';

export default function Template({ children }) {
    return (
        <>
            <motion.div
                key="slide-in"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 0 }}
                exit={{ scaleY: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    background: 'var(--color-text-main)',
                    transformOrigin: 'top',
                    zIndex: 9999,
                    borderRadius: '0 0 24px 24px',
                }}
            />
            <motion.div
                key="slide-out"
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 0 }}
                exit={{ scaleY: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    background: 'var(--color-text-main)',
                    transformOrigin: 'bottom',
                    zIndex: 9999,
                    borderRadius: '24px 24px 0 0',
                }}
            />
            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
                {children}
            </motion.div>
        </>
    );
}
