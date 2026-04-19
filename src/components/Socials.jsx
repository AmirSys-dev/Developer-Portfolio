'use client';
import styles from './Socials.module.css';
import { motion } from 'framer-motion';
import { MessageCircle, Send, Music2, ArrowUpRight } from 'lucide-react';
import TiltCard from './TiltCard';

const socials = [
    { name: 'WhatsApp', link: 'https://wa.me/601171341399', label: '+60 117 134 1399', icon: MessageCircle },
    { name: 'TikTok', link: 'https://tiktok.com/@hiorblx', label: '@hiorblx', icon: Music2 },
    { name: 'Telegram', link: 'https://t.me/colebrs', label: '@colebrs', icon: Send },
];

export default function Socials() {
    return (
        <section className={styles.socials}>
            <motion.h2
                className={styles.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
                Let's Connect
            </motion.h2>

            <div className={styles.grid}>
                {socials.map((social, i) => {
                    const Icon = social.icon;
                    return (
                        <TiltCard
                            key={social.name}
                            className={styles.card}
                            delay={i * 0.1}
                        >
                            <a
                                href={social.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.cardLink}
                            >
                                <div className={styles.cardIcon}>
                                    <Icon size={22} />
                                </div>
                                <div className={styles.cardInfo}>
                                    <span className={styles.platform}>{social.name}</span>
                                    <span className={styles.handle}>{social.label}</span>
                                </div>
                                <ArrowUpRight size={18} className={styles.arrow} />
                            </a>
                        </TiltCard>
                    );
                })}
            </div>
        </section>
    );
}
