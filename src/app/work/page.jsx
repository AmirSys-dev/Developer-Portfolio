'use client';
import styles from './work.module.css';
import { motion } from 'framer-motion';
import TextScramble from '@/components/TextScramble';
import GlassmorphismCard from '@/components/GlassmorphismCard';

const projects = [
    {
        title: 'Telegram Bot',
        role: 'Lead Developer',
        period: '2021 - Present',
        description: 'A comprehensive Telegram bot with 33K+ lines of code processing over 2 million messages. Features include advanced message parsing, ML-powered auto-responses, sentiment analysis, and real-time analytics dashboard.',
        achievements: [
            '33,000+ lines of production code',
            '2M+ messages processed monthly',
            '10,000+ active users',
            'AI/ML integration for smart responses',
            '99.8% uptime over 3 years'
        ],
        tech: ['Node.js', 'MongoDB', 'Telegram API', 'Machine Learning', 'Redis', 'Docker'],
        stats: { users: '10K+', messages: '2M+', uptime: '99.8%' }
    },
    {
        title: 'Game Store Platform',
        role: 'Fullstack Developer & Product Owner',
        period: '2022 - Present',
        description: 'Complete e-commerce platform for game accounts and in-game items. Built from scratch with custom inventory management, automated delivery system, and integrated payment processing.',
        achievements: [
            '$15,000+ revenue generated',
            '500+ successful transactions',
            'Automated delivery pipeline',
            'Custom seller dashboard',
            'Multi-currency support'
        ],
        tech: ['Next.js', 'PostgreSQL', 'Stripe', 'Redis', 'REST API', 'Docker'],
        stats: { transactions: '500+', products: '100+', sellers: '25+' }
    },
    {
        title: 'Kubernetes Infrastructure',
        role: 'DevOps Engineer',
        period: '2023 - Present',
        description: 'Production-grade container orchestration managing microservices architecture. Implemented CI/CD pipelines, monitoring solutions, and automated scaling to handle varying loads.',
        achievements: [
            '99.9% uptime SLA',
            '50+ pods managed',
            'Auto-scaling configuration',
            'Complete monitoring stack',
            'Zero-downtime deployments'
        ],
        tech: ['Kubernetes', 'Docker', 'Prometheus', 'Grafana', 'CI/CD', 'Linux'],
        stats: { uptime: '99.9%', pods: '50+', services: '12' }
    },
    {
        title: 'Cexistore Platform',
        role: 'CTO & Co-Founder',
        period: '2022 - Present',
        description: 'Team collaboration and project management platform built with modern stack. Leading technical direction and development alongside Madzz and Fathan.',
        achievements: [
            '100+ active users',
            '25+ projects managed',
            'Real-time collaboration features',
            'Custom workflow automation',
            'Team of 3 developers'
        ],
        tech: ['React', 'Node.js', 'MongoDB', 'WebSocket', 'AWS', 'Docker'],
        stats: { users: '100+', projects: '25+', team: '3' }
    }
];

export default function Work() {
    return (
        <div className={styles.container}>
            <motion.div
                className={styles.hero}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                <motion.div
                    className={styles.labelBox}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className={styles.line}></div>
                    <span className={styles.label}>PORTFOLIO</span>
                </motion.div>

                <motion.h1
                    className={styles.title}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <TextScramble text="MY WORK" />
                </motion.h1>

                <motion.p
                    className={styles.subtitle}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                >
                    Real products serving real users, built with passion and precision
                </motion.p>
            </motion.div>

            <div className={styles.content}>
                {projects.map((project, i) => (
                    <motion.div
                        key={i}
                        className={styles.project}
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15, duration: 0.7 }}
                    >
                        <div className={styles.projectHeader}>
                            <div>
                                <motion.h2
                                    className={styles.projectTitle}
                                    whileHover={{ x: 10, color: 'var(--color-primary)' }}
                                >
                                    {project.title}
                                </motion.h2>
                                <p className={styles.projectRole}>{project.role}</p>
                            </div>
                            <span className={styles.period}>{project.period}</span>
                        </div>

                        <p className={styles.description}>{project.description}</p>

                        <div className={styles.achievements}>
                            <h3>Key Achievements</h3>
                            <ul>
                                {project.achievements.map((achievement, j) => (
                                    <motion.li
                                        key={j}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.15 + j * 0.05 }}
                                    >
                                        {achievement}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        <div className={styles.projectFooter}>
                            <div className={styles.tech}>
                                {project.tech.map(t => (
                                    <motion.span
                                        key={t}
                                        className={styles.techTag}
                                        whileHover={{ scale: 1.05, y: -2 }}
                                    >
                                        {t}
                                    </motion.span>
                                ))}
                            </div>

                            <div className={styles.stats}>
                                {Object.entries(project.stats).map(([key, value]) => (
                                    <div key={key} className={styles.stat}>
                                        <span className={styles.statValue}>{value}</span>
                                        <span className={styles.statLabel}>{key}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
