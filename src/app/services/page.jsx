'use client';
import styles from './services.module.css';
import { motion } from 'framer-motion';

const services = [
    { id: 1, title: 'Fullstack Development', desc: 'Next.js, React, Node.js, complete web applications', icon: '💻' },
    { id: 2, title: 'Bot Development', desc: 'Telegram bots, Discord bots, automation systems', icon: '🤖' },
    { id: 3, title: 'Server Infrastructure', desc: 'Kubernetes, Docker, Pterodactyl panel setup', icon: '🖥️' },
    { id: 4, title: 'E-Commerce', desc: 'Shopping platforms, payment integration', icon: '🛒' },
    { id: 5, title: 'Tech Consulting', desc: 'CTO-level strategy and architecture', icon: '📊' }
];

export default function Services() {
    return (
        <div className={styles.container}>
            <motion.h1
                className={styles.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                SERVICES
            </motion.h1>

            <div className={styles.grid}>
                {services.map((service, i) => (
                    <motion.div
                        key={service.id}
                        className={styles.card}
                        initial={{ opacity: 0, y: 80 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        whileHover={{ scale: 1.02, y: -10 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <span className={styles.icon}>{service.icon}</span>
                        <h3 className={styles.cardTitle}>{service.title}</h3>
                        <p className={styles.desc}>{service.desc}</p>
                        <span className={styles.number}>0{service.id}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
