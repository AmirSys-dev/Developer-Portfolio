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
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    background: '#021a24', /* Deep Navy Curtain */
                    transformOrigin: 'top',
                    zIndex: 9999,
                }}
            />
            <motion.div
                key="slide-out"
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 0 }}
                exit={{ scaleY: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    background: '#021a24', /* Deep Navy Curtain */
                    transformOrigin: 'bottom',
                    zIndex: 9999,
                }}
            />
            {children}
        </>
    );
}
