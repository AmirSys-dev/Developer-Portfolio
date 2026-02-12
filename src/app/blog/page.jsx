'use client';
import styles from './blog.module.css';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import BlogSearch from '@/components/BlogSearch';
import CategoryFilter from '@/components/CategoryFilter';

const blogPosts = [
    {
        id: 'telegram-bot-architecture',
        title: 'Building a Telegram Bot That Handles 2M+ Messages',
        excerpt: 'Deep dive into the architecture, scaling challenges, and lessons learned from building a production bot with 33K+ lines of code',
        date: 'Jan 15, 2024',
        readTime: '12 min read',
        category: 'Development',
        tags: ['Node.js', 'Telegram', 'Architecture', 'Scaling'],
        link: '/blog/telegram-bot-architecture'
    },
    {
        id: 'kubernetes-production',
        title: 'Deploying Production Apps to Kubernetes at 15',
        excerpt: 'How I learned container orchestration, achieved 99.9% uptime, and what I wish I knew before starting',
        date: 'Dec 28, 2023',
        readTime: '10 min read',
        category: 'DevOps',
        tags: ['Kubernetes', 'Docker', 'DevOps', 'Infrastructure'],
        link: '/blog/kubernetes-production'
    },
    {
        id: 'game-store-monetization',
        title: 'Building a Game Store Platform as a Supplier',
        excerpt: 'The journey of becoming a game key supplier and building the e-commerce platform from scratch',
        date: 'Nov 20, 2023',
        readTime: '15 min read',
        category: 'Business',
        tags: ['E-commerce', 'Next.js', 'Stripe', 'Supplier'],
        link: '/blog/game-store-monetization'
    },
    {
        id: 'cto-at-15',
        title: 'What It\'s Like Being a CTO at 15 Years Old',
        excerpt: 'The challenges, victories, and reality of leading a technical team while still in school',
        date: 'Oct 10, 2023',
        readTime: '8 min read',
        category: 'Career',
        tags: ['Leadership', 'Career', 'Personal'],
        link: '/blog/cto-at-15'
    },
    {
        id: 'coding-journey',
        title: 'My 5-Year Coding Journey: From Python to Production',
        excerpt: 'How I went from writing basic scripts to managing enterprise systems, and what I learned along the way',
        date: 'Sep 5, 2023',
        readTime: '11 min read',
        category: 'Personal',
        tags: ['Journey', 'Learning', 'Growth'],
        link: '/blog/coding-journey'
    },
    {
        id: 'ml-telegram',
        title: 'Adding Machine Learning to a Telegram Bot',
        excerpt: 'Implementing AI-powered auto-responses and sentiment analysis for better user experience',
        date: 'Aug 18, 2023',
        readTime: '13 min read',
        category: 'AI/ML',
        tags: ['Machine Learning', 'Python', 'NLP'],
        link: '/blog/ml-telegram'
    }
];

const categories = ['All', 'Development', 'DevOps', 'Business', 'Career', 'Personal', 'AI/ML'];

export default function Blog() {
    const [filteredPosts, setFilteredPosts] = useState(blogPosts);
    const [activeCategory, setActiveCategory] = useState('All');

    const handleCategoryFilter = (category) => {
        setActiveCategory(category);
        if (category === 'All') {
            setFilteredPosts(blogPosts);
        } else {
            setFilteredPosts(blogPosts.filter(post => post.category === category));
        }
    };

    return (
        <div className={styles.container}>
            <motion.div
                className={styles.hero}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                <motion.div
                    className={styles.labelBox}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className={styles.line}></div>
                    <span className={styles.label}>INSIGHTS & STORIES</span>
                </motion.div>

                <motion.h1
                    className={styles.title}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    BLOG
                </motion.h1>

                <motion.p
                    className={styles.subtitle}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                >
                    Lessons learned, technical deep dives, and thoughts on building products
                </motion.p>

                {/* Search and Filter */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    style={{ marginTop: '2rem', maxWidth: '600px', margin: '2rem auto 0' }}
                >
                    <BlogSearch posts={blogPosts} onSearch={setFilteredPosts} />
                    <div style={{ marginTop: '1.5rem' }}>
                        <CategoryFilter
                            categories={categories}
                            activeCategory={activeCategory}
                            onCategoryChange={handleCategoryFilter}
                        />
                    </div>
                </motion.div>
            </motion.div>

            <div className={styles.content}>
                <div className={styles.grid}>
                    {filteredPosts.map((post, i) => (
                        <Link href={post.link} key={post.id} className={styles.cardLink}>
                            <motion.article
                                className={styles.card}
                                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                whileHover={{
                                    y: -12,
                                    scale: 1.02,
                                    transition: { duration: 0.3 }
                                }}
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                <div className={styles.cardHeader}>
                                    <span className={styles.category}>{post.category}</span>
                                    <span className={styles.date}>{post.date}</span>
                                </div>

                                <h2 className={styles.postTitle}>{post.title}</h2>
                                <p className={styles.excerpt}>{post.excerpt}</p>

                                <div className={styles.tags}>
                                    {post.tags.map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>

                                <div className={styles.footer}>
                                    <span className={styles.readTime}>{post.readTime}</span>
                                    <div className={styles.arrow}>→</div>
                                </div>
                            </motion.article>
                        </Link>
                    ))}
                </div>

                <motion.div
                    className={styles.cta}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>Want to stay updated?</h2>
                    <p>More articles coming soon. Follow my journey as I build, learn, and share.</p>
                </motion.div>
            </div>
        </div>
    );
}
