'use client';
import styles from '../blog.module.css';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Article5() {
    return (
        <div className={styles.articleContainer}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <Link href="/blog" className={styles.backLink}>← Back to Blog</Link>

                <div className={styles.articleMeta}>
                    <span className={styles.articleTag}>Startup</span>
                    <span>Nov 30, 2025</span>
                    <span>6 min read</span>
                </div>

                <h1 className={styles.articleTitle}>Why We Built Cexistore</h1>

                <div className={styles.articleContent}>
                    <p>Cexistore started as an idea between friends. We wanted to build something that was truly ours - not just work for someone else, but create something from scratch.</p>

                    <h2>The Team</h2>
                    <p>Our team consists of three people:</p>
                    <ul>
                        <li><strong>Amiruddin (Me)</strong> - CTO, handles all technical development</li>
                        <li><strong>Madzz</strong> - Developer, frontend and design</li>
                        <li><strong>Fathan</strong> - Developer, backend and operations</li>
                    </ul>

                    <h2>The Vision</h2>
                    <p>We saw a gap in the market for reliable digital services. Many existing solutions were either too expensive, too complicated, or simply unreliable. We wanted to change that.</p>

                    <h2>What We Offer</h2>
                    <ul>
                        <li>Game content and accounts</li>
                        <li>Digital services</li>
                        <li>Custom bot development</li>
                        <li>Server hosting solutions</li>
                    </ul>

                    <h2>Building Together</h2>
                    <p>The best part of Cexistore is the teamwork. We each bring different skills to the table:</p>
                    <ul>
                        <li>I handle the backend, infrastructure, and complex features</li>
                        <li>Madzz creates the user interfaces and ensures great UX</li>
                        <li>Fathan manages servers and keeps everything running</li>
                    </ul>

                    <h2>The Future</h2>
                    <p>We're just getting started. Our plans include:</p>
                    <ol>
                        <li>Expanding our product offerings</li>
                        <li>Building a larger community</li>
                        <li>Creating more automation tools</li>
                        <li>Growing the team</li>
                    </ol>

                    <p>Cexistore is more than a business - it's proof that young people can build real things. We're excited for what's next.</p>
                </div>
            </motion.div>
        </div>
    );
}
