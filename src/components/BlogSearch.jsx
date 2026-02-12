'use client';
import { useState } from 'react';
import styles from './BlogSearch.module.css';
import { motion } from 'framer-motion';

export default function BlogSearch({ posts, onSearch }) {
    const [query, setQuery] = useState('');

    const handleSearch = (e) => {
        const value = e.target.value;
        setQuery(value);

        if (value.trim() === '') {
            onSearch(posts);
            return;
        }

        const filtered = posts.filter(post =>
            post.title.toLowerCase().includes(value.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(value.toLowerCase()) ||
            post.tags.some(tag => tag.toLowerCase().includes(value.toLowerCase()))
        );

        onSearch(filtered);
    };

    return (
        <motion.div
            className={styles.searchContainer}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <div className={styles.searchIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                </svg>
            </div>
            <input
                type="text"
                className={styles.searchInput}
                placeholder="Search articles..."
                value={query}
                onChange={handleSearch}
            />
            {query && (
                <button
                    className={styles.clearBtn}
                    onClick={() => { setQuery(''); onSearch(posts); }}
                >
                    ✕
                </button>
            )}
        </motion.div>
    );
}
