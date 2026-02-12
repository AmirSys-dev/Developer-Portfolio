'use client';
import styles from '../blog.module.css';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Article1() {
    return (
        <div className={styles.articleContainer}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <Link href="/blog" className={styles.backLink}>← Back to Blog</Link>

                <div className={styles.articleMeta}>
                    <span className={styles.articleTag}>Engineering</span>
                    <span>Feb 6, 2026</span>
                    <span>15 min read</span>
                </div>

                <h1 className={styles.articleTitle}>Building a 33K Line Telegram Bot — From Zero to Scale</h1>

                <div className={styles.articleContent}>
                    <p>When I started building my Telegram bot, I had no idea it would grow to over 33,000 lines of code and process more than 2 million messages. This is the complete story of how I built it from scratch.</p>

                    <h2>The Beginning</h2>
                    <p>It started as a simple automation tool. I needed to manage multiple tasks and wanted a bot that could help me streamline my workflow. The first version was barely 200 lines of code.</p>

                    <h2>Architecture Decisions</h2>
                    <p>As the bot grew, I had to make critical architecture decisions:</p>
                    <ul>
                        <li><strong>Node.js</strong> for the runtime - fast, event-driven, perfect for I/O operations</li>
                        <li><strong>MongoDB</strong> for data storage - flexible schema, easy to scale</li>
                        <li><strong>Redis</strong> for caching - reduced database load by 70%</li>
                        <li><strong>Docker</strong> for deployment - consistent environments across dev and prod</li>
                    </ul>

                    <h2>Scaling Challenges</h2>
                    <p>When the bot hit 10,000 active users, everything started breaking. Database queries slowed down, memory usage spiked, and response times went from milliseconds to seconds.</p>
                    <p>Here's how I solved each problem:</p>
                    <ul>
                        <li>Implemented connection pooling for MongoDB</li>
                        <li>Added Redis caching layer for frequently accessed data</li>
                        <li>Refactored message handlers to use async queues</li>
                        <li>Set up horizontal scaling with PM2 clusters</li>
                    </ul>

                    <h2>Current Stats</h2>
                    <ul>
                        <li>33,000+ lines of code</li>
                        <li>2,000,000+ messages processed</li>
                        <li>99.9% uptime</li>
                        <li>Average response time: 50ms</li>
                    </ul>

                    <h2>Lessons Learned</h2>
                    <p>If I could go back and do it again, I would:</p>
                    <ol>
                        <li>Start with TypeScript from day one</li>
                        <li>Write tests earlier (not after 10K lines)</li>
                        <li>Plan for scale from the beginning</li>
                        <li>Document everything as I go</li>
                    </ol>

                    <p>Building this bot taught me more about real-world software engineering than any course ever could. The challenges of scaling, the importance of good architecture, and the value of clean code - these lessons stick with you.</p>
                </div>
            </motion.div>
        </div>
    );
}
