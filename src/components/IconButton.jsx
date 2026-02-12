'use client';
import { motion } from 'framer-motion';
import styles from './IconButton.module.css';

export default function IconButton({ icon, onClick, size = 40, tooltip }) {
    return (
        <motion.button
            className={styles.button}
            onClick={onClick}
            style={{ width: size, height: size }}
            whileHover={{ scale: 1.1, backgroundColor: 'rgba(0,224,255,0.2)' }}
            whileTap={{ scale: 0.9 }}
            title={tooltip}
        >
            {icon}
        </motion.button>
    );
}
