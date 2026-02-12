'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './GlitchText.module.css';

export default function GlitchText({ children, className = '' }) {
    return (
        <motion.span
            className={`${styles.glitch} ${className}`}
            data-text={children}
            whileHover={{ scale: 1.02 }}
        >
            {children}
        </motion.span>
    );
}
