'use client';
import { motion } from 'framer-motion';
import styles from './CategoryFilter.module.css';

export default function CategoryFilter({
    categories,
    activeCategory,
    onSelect
}) {
    return (
        <motion.div
            className={styles.filterContainer}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            {categories.map((category) => (
                <motion.button
                    key={category}
                    className={`${styles.filterBtn} ${activeCategory === category ? styles.active : ''}`}
                    onClick={() => onSelect(category)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {category}
                </motion.button>
            ))}
        </motion.div>
    );
}
