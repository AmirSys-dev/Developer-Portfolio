'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import styles from './RelatedPosts.module.css';

export default function RelatedPosts({ posts, currentPostId }) {
    const related = posts
        .filter(p => p.id !== currentPostId)
        .slice(0, 3);

    if (related.length === 0) return null;

    return (
        <motion.div
            className={styles.container}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <h3 className={styles.title}>Related Articles</h3>
            <div className={styles.grid}>
                {related.map((post, index) => (
                    <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Link href={post.link} className={styles.card}>
                            <span className={styles.category}>{post.category}</span>
                            <h4 className={styles.postTitle}>{post.title}</h4>
                            <span className={styles.readTime}>{post.readTime}</span>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
