'use client';
import { motion } from 'framer-motion';
import styles from './Breadcrumbs.module.css';
import Link from 'next/link';

export default function Breadcrumbs({ items }) {
    return (
        <nav className={styles.nav}>
            {items.map((item, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                >
                    {i > 0 && <span className={styles.separator}>/</span>}
                    {item.href ? (
                        <Link href={item.href} className={styles.link}>{item.label}</Link>
                    ) : (
                        <span className={styles.current}>{item.label}</span>
                    )}
                </motion.span>
            ))}
        </nav>
    );
}
