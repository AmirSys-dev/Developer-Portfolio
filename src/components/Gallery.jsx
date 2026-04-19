'use client';
import styles from './Gallery.module.css';
import { motion } from 'framer-motion';
import { Bot, ShoppingCart, Server, Layers, ArrowUpRight } from 'lucide-react';

const projects = [
    {
        title: 'Telegram Bot',
        description: '33K+ lines of code processing 2M+ messages with advanced AI features',
        tech: ['Node.js', 'MongoDB', 'Telegram API', 'ML'],
        stats: { lines: '33K+', users: '10K+' },
        icon: Bot
    },
    {
        title: 'Game Store',
        description: 'Full-stack e-commerce platform for game accounts and in-game items',
        tech: ['Next.js', 'Stripe', 'PostgreSQL', 'Redis'],
        stats: { sales: '500+', products: '100+' },
        icon: ShoppingCart
    },
    {
        title: 'Kubernetes Infrastructure',
        description: 'Production-grade container orchestration with 99.9% uptime',
        tech: ['Docker', 'Kubernetes', 'DevOps', 'Monitoring'],
        stats: { uptime: '99.9%', pods: '50+' },
        icon: Server
    },
    {
        title: 'Cexistore Platform',
        description: 'Team collaboration and project management platform',
        tech: ['React', 'Node.js', 'MongoDB', 'WebSocket'],
        stats: { users: '100+', projects: '25+' },
        icon: Layers
    }
];

export default function Gallery() {
    return (
        <section className={styles.gallery}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
                <span className={styles.label}>Selected Projects</span>
                <h2 className={styles.title}>Portfolio</h2>
                <p className={styles.subtitle}>Real products serving real users</p>
            </motion.div>

            <div className={styles.grid}>
                {projects.map((project, i) => {
                    const Icon = project.icon;
                    return (
                        <motion.div
                            key={i}
                            className={styles.card}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.6,
                                delay: i * 0.1,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                            whileHover={{ y: -6, transition: { duration: 0.25 } }}
                        >
                            <div className={styles.cardTop}>
                                <div className={styles.cardIcon}>
                                    <Icon size={22} />
                                </div>
                                <ArrowUpRight size={18} className={styles.arrow} />
                            </div>

                            <h3 className={styles.cardTitle}>{project.title}</h3>
                            <p className={styles.cardDesc}>{project.description}</p>

                            <div className={styles.cardStats}>
                                {Object.entries(project.stats).map(([key, value]) => (
                                    <div key={key} className={styles.cardStat}>
                                        <span className={styles.cardStatValue}>{value}</span>
                                        <span className={styles.cardStatKey}>{key}</span>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.cardTech}>
                                {project.tech.map(t => (
                                    <span key={t} className={styles.techTag}>{t}</span>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
