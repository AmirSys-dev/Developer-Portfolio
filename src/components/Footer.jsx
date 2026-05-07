'use client';
import styles from './Footer.module.css';
import Link from 'next/link';
import { MessageCircle, Send, Music2, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.top}>
                <div className={`${styles.column} ${styles.main}`}>
                    <h4>Mr.Arsyad</h4>
                    <p>Elite Programmer & Student @ SMK Paduka Tuan Segamat</p>
                </div>

                <div className={styles.column}>
                    <h4>Sitemap</h4>
                    <div className={styles.linkList}>
                        <Link href="/" className={styles.link}>Home</Link>
                        <Link href="/about" className={styles.link}>About</Link>
                        <Link href="/work" className={styles.link}>Work</Link>
                        <Link href="/blog" className={styles.link}>Blog</Link>
                        <Link href="/contact" className={styles.link}>Contact</Link>
                    </div>
                </div>

                <div className={styles.column}>
                    <h4>Contact</h4>
                    <div className={styles.linkList}>
                        <a href="https://wa.me/601171341399" target="_blank" rel="noopener noreferrer" className={styles.link}>
                            <MessageCircle size={14} /> WhatsApp
                        </a>
                        <a href="https://t.me/colebrs" target="_blank" rel="noopener noreferrer" className={styles.link}>
                            <Send size={14} /> Telegram
                        </a>
                        <a href="https://tiktok.com/@hiorblx" target="_blank" rel="noopener noreferrer" className={styles.link}>
                            <Music2 size={14} /> TikTok
                        </a>
                        <a href="mailto:amirsyse@gmail.com" className={styles.link}>
                            <Mail size={14} /> Email
                        </a>
                    </div>
                </div>
            </div>

            <div className={styles.bottom}>
                <div className={styles.copy}>
                    &copy; 2026 Muhammad Amiruddin (Mr.Arsyad). All rights reserved.
                </div>
            </div>
        </footer>
    );
}
