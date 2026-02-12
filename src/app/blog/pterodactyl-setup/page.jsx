'use client';
import styles from '../blog.module.css';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Article4() {
    return (
        <div className={styles.articleContainer}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <Link href="/blog" className={styles.backLink}>← Back to Blog</Link>

                <div className={styles.articleMeta}>
                    <span className={styles.articleTag}>Infrastructure</span>
                    <span>Dec 20, 2025</span>
                    <span>10 min read</span>
                </div>

                <h1 className={styles.articleTitle}>Setting Up Pterodactyl Panel for Game Servers</h1>

                <div className={styles.articleContent}>
                    <p>Pterodactyl is an open-source game server management panel that makes hosting game servers much easier. Here's how I set it up for my projects.</p>

                    <h2>What is Pterodactyl?</h2>
                    <p>Pterodactyl Panel is a free, open-source game server management panel built with PHP, React, and Go. It supports games like Minecraft, Rust, ARK, and many more.</p>

                    <h2>Prerequisites</h2>
                    <ul>
                        <li>Ubuntu 20.04+ or Debian 11+</li>
                        <li>Docker and Docker Compose</li>
                        <li>Domain name with SSL</li>
                        <li>At least 2GB RAM for the panel</li>
                    </ul>

                    <h2>Installation Steps</h2>
                    <ol>
                        <li>Set up the database (MySQL/MariaDB)</li>
                        <li>Install PHP 8.1+ with required extensions</li>
                        <li>Install Composer and Node.js</li>
                        <li>Download and configure Pterodactyl</li>
                        <li>Set up Wings (the daemon)</li>
                        <li>Configure Nginx with SSL</li>
                    </ol>

                    <h2>My Configuration</h2>
                    <p>For my setup, I run:</p>
                    <ul>
                        <li>Panel on a separate VPS (2 CPU, 4GB RAM)</li>
                        <li>Wings nodes on dedicated game servers</li>
                        <li>Cloudflare for DNS and DDoS protection</li>
                        <li>Automated backups to S3</li>
                    </ul>

                    <h2>Tips and Tricks</h2>
                    <ul>
                        <li>Use allocations wisely - plan your port ranges</li>
                        <li>Set up proper resource limits per server</li>
                        <li>Enable SFTP for easy file management</li>
                        <li>Create custom eggs for specific games</li>
                    </ul>

                    <p>Pterodactyl made managing game servers so much easier. The web interface is clean, and the API allows for automation.</p>
                </div>
            </motion.div>
        </div>
    );
}
