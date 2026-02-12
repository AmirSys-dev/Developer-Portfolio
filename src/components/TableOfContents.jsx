'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './TableOfContents.module.css';

export default function TableOfContents() {
    const [headings, setHeadings] = useState([]);
    const [activeId, setActiveId] = useState('');

    useEffect(() => {
        const elements = document.querySelectorAll('h2, h3');
        const items = Array.from(elements).map((el, index) => ({
            id: el.id || `heading-${index}`,
            text: el.textContent,
            level: el.tagName === 'H2' ? 2 : 3
        }));

        // Add IDs to headings if they don't have one
        elements.forEach((el, index) => {
            if (!el.id) el.id = `heading-${index}`;
        });

        setHeadings(items);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                });
            },
            { rootMargin: '-20% 0% -35% 0%' }
        );

        elements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    if (headings.length === 0) return null;

    return (
        <motion.nav
            className={styles.toc}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
        >
            <h4 className={styles.tocTitle}>On this page</h4>
            <ul className={styles.tocList}>
                {headings.map((heading) => (
                    <li
                        key={heading.id}
                        className={`${styles.tocItem} ${heading.level === 3 ? styles.sub : ''} ${activeId === heading.id ? styles.active : ''}`}
                    >
                        <a href={`#${heading.id}`}>{heading.text}</a>
                    </li>
                ))}
            </ul>
        </motion.nav>
    );
}
