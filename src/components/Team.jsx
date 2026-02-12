'use client';
import styles from './Team.module.css';
import { motion } from 'framer-motion';

const team = [
    { name: 'Amiruddin', role: 'CTO & ML Lead', hasPhoto: true },
    { name: 'Madzz', role: 'Developer', initial: 'M' },
    { name: 'Fathan', role: 'Developer', initial: 'F' }
];

export default function Team() {
    return (
        <section className={styles.team}>
            <div className={styles.header}>
                <motion.div
                    className={styles.logoContainer}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <img
                        src="/images/cexistore.jpg"
                        alt="Cexistore Logo"
                        className={styles.logo}
                    />
                </motion.div>
                <motion.span
                    className={styles.label}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    The Crew
                </motion.span>
                <motion.h2
                    className={styles.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    CEXISTORE
                </motion.h2>
                <p className={styles.tagline}>Sales Online And Cheaps</p>
            </div>

            <div className={styles.grid}>
                {team.map((member, i) => (
                    <motion.div
                        key={i}
                        className={styles.card}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.15 }}
                        whileHover={{ y: -10 }}
                    >
                        <div className={styles.avatar}>
                            {member.hasPhoto ? (
                                <img
                                    src="/images/amir.jpg"
                                    alt={member.name}
                                    className={styles.memberPhoto}
                                />
                            ) : (
                                <span>{member.initial}</span>
                            )}
                        </div>
                        <h3 className={styles.name}>{member.name}</h3>
                        <p className={styles.role}>{member.role}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
