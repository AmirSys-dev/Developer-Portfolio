'use client';
import styles from '../blog.module.css';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Article2() {
    return (
        <div className={styles.articleContainer}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <Link href="/blog" className={styles.backLink}>← Back to Blog</Link>

                <div className={styles.articleMeta}>
                    <span className={styles.articleTag}>Business</span>
                    <span>Jan 28, 2026</span>
                    <span>8 min read</span>
                </div>

                <h1 className={styles.articleTitle}>Starting a Game Content Business at 15</h1>

                <div className={styles.articleContent}>
                    <p>At 15 years old, I started a business selling game accounts and in-game items. This is how I built it from zero to a profitable operation.</p>

                    <h2>How It Started</h2>
                    <p>I was an avid gamer and noticed that many players wanted to skip the grinding process. They were willing to pay for accounts that already had high levels, rare items, or competitive rankings.</p>

                    <h2>The Business Model</h2>
                    <p>Our model is simple but effective:</p>
                    <ul>
                        <li><strong>Acquisition</strong> - We source accounts through various legitimate channels</li>
                        <li><strong>Verification</strong> - Each account is verified for authenticity and security</li>
                        <li><strong>Listing</strong> - Products are listed on our platform with detailed descriptions</li>
                        <li><strong>Delivery</strong> - Instant delivery through our automated system</li>
                    </ul>

                    <h2>Technical Infrastructure</h2>
                    <p>I built the entire platform myself:</p>
                    <ul>
                        <li>Next.js frontend with responsive design</li>
                        <li>Node.js backend for API and automation</li>
                        <li>PostgreSQL for transactional data</li>
                        <li>Stripe integration for payments</li>
                        <li>Telegram bot for customer support</li>
                    </ul>

                    <h2>Challenges Faced</h2>
                    <p>Running a business at 15 comes with unique challenges:</p>
                    <ul>
                        <li>Balancing school with business operations</li>
                        <li>Building trust with customers (age perception)</li>
                        <li>Payment processing limitations for minors</li>
                        <li>Learning legal and tax requirements</li>
                    </ul>

                    <h2>Key Takeaways</h2>
                    <ol>
                        <li>Age is not a barrier to entrepreneurship</li>
                        <li>Technical skills give you a massive advantage</li>
                        <li>Customer service is everything</li>
                        <li>Automate as much as possible</li>
                    </ol>

                    <p>If you're young and thinking about starting a business, just do it. The worst that can happen is you learn something valuable.</p>
                </div>
            </motion.div>
        </div>
    );
}
