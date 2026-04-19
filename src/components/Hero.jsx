'use client';
import styles from './Hero.module.css';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import TypewriterText from '@/components/TypewriterText';
import AnimatedCounter from '@/components/AnimatedCounter';
import { ChevronDown, Code2, MessageSquare, Sparkles } from 'lucide-react';

const Robot3D = dynamic(() => import('@/components/Robot3D'), { ssr: false });

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.grid}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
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
                        Amiruddin
                        <br />
                        <span className={styles.lastName}>Arsyad</span>
                    </motion.h1>

                    <motion.div
                        className={styles.roleWrapper}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                    >
                        <p className={styles.role}>
                            <TypewriterText
                                texts={['Fullstack Developer', 'CTO at Cexistore', 'Builder', 'Creator']}
                                speed={80}
                                pauseDuration={1500}
                            />
                        </p>
                    </motion.div>

                    <motion.div
                        className={styles.stats}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                    >
                        <div className={styles.statCard}>
                            <Code2 size={18} className={styles.statIcon} />
                            <span className={styles.statNum}>
                                <AnimatedCounter end={33} suffix="K+" duration={2} />
                            </span>
                            <span className={styles.statLabel}>Lines</span>
                        </div>
                        <div className={styles.statCard}>
                            <MessageSquare size={18} className={styles.statIcon} />
                            <span className={styles.statNum}>
                                <AnimatedCounter end={2} suffix="M+" duration={2} />
                            </span>
                            <span className={styles.statLabel}>Messages</span>
                        </div>
                        <div className={styles.statCard}>
                            <Sparkles size={18} className={styles.statIcon} />
                            <span className={styles.statNum}>
                                <AnimatedCounter end={15} duration={1.5} />
                            </span>
                            <span className={styles.statLabel}>Years Old</span>
                        </div>
                    </motion.div>
                </motion.div>

                <motion.div
                    className={styles.robotWrapper}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                    <Robot3D />
                </motion.div>
            </div>

            <motion.div
                className={styles.scroll}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <ChevronDown size={20} className={styles.scrollIcon} />
                <span>Scroll</span>
            </motion.div>
        </section>
    );
}
