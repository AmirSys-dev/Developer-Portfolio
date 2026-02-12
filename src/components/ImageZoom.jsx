'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './ImageZoom.module.css';

export default function ImageZoom({ src, alt, className = '' }) {
    const [isZoomed, setIsZoomed] = useState(false);

    return (
        <>
            <motion.div
                className={`${styles.imageContainer} ${className}`}
                onClick={() => setIsZoomed(true)}
                whileHover={{ scale: 1.02 }}
            >
                <img src={src} alt={alt} className={styles.image} />
                <div className={styles.zoomIcon}>🔍</div>
            </motion.div>

            {isZoomed && (
                <motion.div
                    className={styles.overlay}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => setIsZoomed(false)}
                >
                    <motion.img
                        src={src}
                        alt={alt}
                        className={styles.zoomedImage}
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                    />
                    <button className={styles.closeBtn}>✕</button>
                </motion.div>
            )}
        </>
    );
}
