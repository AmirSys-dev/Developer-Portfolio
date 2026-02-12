'use client';
import { motion } from 'framer-motion';
import styles from './ShareButtons.module.css';

export default function ShareButtons({ url, title }) {
    const shareLinks = [
        {
            name: 'Twitter',
            icon: 'X',
            href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`
        },
        {
            name: 'LinkedIn',
            icon: 'in',
            href: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`
        },
        {
            name: 'WhatsApp',
            icon: 'W',
            href: `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`
        }
    ];

    return (
        <div className={styles.shareContainer}>
            <span className={styles.label}>Share:</span>
            <div className={styles.buttons}>
                {shareLinks.map((link) => (
                    <motion.a
                        key={link.name}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.shareBtn}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        title={`Share on ${link.name}`}
                    >
                        {link.icon}
                    </motion.a>
                ))}
            </div>
        </div>
    );
}
