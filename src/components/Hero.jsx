'use client';
import styles from './Hero.module.css';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import TypewriterText from '@/components/TypewriterText';
import AnimatedCounter from '@/components/AnimatedCounter';
import { ChevronDown } from 'lucide-react';

const Robot3D = dynamic(() => import('@/components/Robot3D'), { ssr: false });

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.robotBg}>
                <Robot3D />
            </div>

            <div className={styles.content}>
                <motion.div
                    className={styles.badge}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    <span className={styles.badgeDot} />
                    Available for work
                </motion.div>

                <motion.h1
                    className={styles.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    Muhammad
                    <br />
                    <span className={styles.lastName}>Amiruddin</span>
                </motion.h1>

                <motion.p
                    className={styles.role}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                >
                    <TypewriterText
                        texts={['Elite Programmer', 'Student @ SMK Paduka Tuan Segamat', 'Google-Level Corporate Skills', 'Friendly Builder', 'Badminton Enthusiast']}
                        speed={80}
                        pauseDuration={1500}
                    />
                </motion.p>

                <motion.div
                    className={styles.stats}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                >
                    <div className={styles.statItem}>
                        <span className={styles.statNum}>
                            <AnimatedCounter end={99} suffix="+" duration={2} />
                        </span>
                        <span className={styles.statLabel}>Projects Built</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.statItem}>
                        <span className={styles.statNum}>
                            <AnimatedCounter end={100} suffix="%" duration={2} />
                        </span>
                        <span className={styles.statLabel}>Google-Tier Code</span>
                    </div>
                    <div className={styles.statDivider} />
                    <div className={styles.statItem}>
                        <span className={styles.statNum}>No.1</span>
                        <span className={styles.statLabel}>In Segamat</span>
                    </div>
                </motion.div>
            </div>

            <motion.div
                className={styles.scroll}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <ChevronDown size={18} className={styles.scrollIcon} />
            </motion.div>
        </section>
    );
}
