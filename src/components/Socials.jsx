'use client';
import styles from './Socials.module.css';
import { motion } from 'framer-motion';

const socials = [
    {
        name: 'WhatsApp',
        link: 'https://wa.me/601171341399',
        label: '+60 117 134 1399'
    },
    {
        name: 'TikTok',
        link: 'https://tiktok.com/@hiorblx',
        label: '@hiorblx'
    },
    {
        name: 'Telegram',
        link: 'https://t.me/colebrs',
        label: '@colebrs'
    }
];

export default function Socials() {
    return (
        <section className={styles.socials}>
            <motion.h2
                className={styles.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                LET'S CONNECT
            </motion.h2>

            <div className={styles.grid}>
                {socials.map((social, i) => (
                    <motion.a
                        key={social.name}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.card}
                        initial={{ opacity: 0, scale: 0.8, y: 50 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: i * 0.15,
                            type: 'spring',
                            stiffness: 100
                        }}
                        whileHover={{
                            scale: 1.05,
                            y: -10,
                            transition: { duration: 0.2 }
                        }}
                    >
                        <span className={styles.platform}>{social.name}</span>
                        <span className={styles.handle}>{social.label}</span>
                    </motion.a>
                ))}
            </div>
        </section>
    );
}
