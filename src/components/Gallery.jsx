'use client';
import styles from './Gallery.module.css';
import { motion } from 'framer-motion';

const projects = [
    {
        title: 'Telegram Bot',
        description: '33K+ lines of code processing 2M+ messages with advanced AI features',
        tech: 'Node.js • MongoDB • Telegram API • Machine Learning',
        stats: { lines: '33K+', users: '10K+' }
    },
    {
        title: 'Game Store',
        description: 'Full-stack e-commerce platform for game accounts and in-game items',
        tech: 'Next.js • Stripe • PostgreSQL • Redis',
        stats: { sales: '500+', products: '100+' }
    },
    {
        title: 'Kubernetes Infrastructure',
        description: 'Production-grade container orchestration with 99.9% uptime',
        tech: 'Docker • Kubernetes • DevOps • Monitoring',
        stats: { uptime: '99.9%', pods: '50+' }
    },
    {
        title: 'Cexistore Platform',
        description: 'Team collaboration and project management platform',
        tech: 'React • Node.js • MongoDB • WebSocket',
        stats: { users: '100+', projects: '25+' }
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
                transition={{ duration: 0.8 }}
            >
                <div className={styles.labelBox}>
                    <div className={styles.labelLine}></div>
                    <span className={styles.label}>SELECTED PROJECTS</span>
                    <div className={styles.labelLine}></div>
                </div>
                <h2 className={styles.title}>PORTFOLIO</h2>
                <p className={styles.subtitle}>Real products serving real users</p>
            </motion.div>

            <div className={styles.grid}>
                {projects.map((project, i) => (
                    <motion.div
                        key={i}
                        className={styles.card}
                        initial={{ opacity: 0, y: 60, rotateX: -20 }}
                        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.7,
                            delay: i * 0.15,
                            type: 'spring',
                            stiffness: 100
                        }}
                        whileHover={{
                            y: -15,
                            rotateY: 5,
                            scale: 1.03,
                            transition: { duration: 0.3 }
                        }}
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        <div className={styles.cardHeader}>
                            <span className={styles.cardNumber}>0{i + 1}</span>
                            <div className={styles.cardStats}>
                                {Object.entries(project.stats).map(([key, value]) => (
                                    <span key={key} className={styles.cardStat}>
                                        {value} {key}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>{project.title}</h3>
                            <p className={styles.cardDesc}>{project.description}</p>

                            <div className={styles.cardFooter}>
                                <span className={styles.cardTech}>{project.tech}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
