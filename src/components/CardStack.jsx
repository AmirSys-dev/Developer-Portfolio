'use client';
import { motion } from 'framer-motion';
import styles from './CardStack.module.css';

export default function CardStack({ cards }) {
    return (
        <div className={styles.stack}>
            {cards.map((card, i) => (
                <motion.div
                    key={i}
                    className={styles.card}
                    style={{
                        zIndex: cards.length - i,
                        top: i * 8,
                        left: i * 4
                    }}
                    whileHover={{
                        y: -20,
                        rotate: -2,
                        scale: 1.02
                    }}
                >
                    {card}
                </motion.div>
            ))}
        </div>
    );
}
