'use client';
import styles from './Hero.module.css';
import { motion } from 'framer-motion';
import TypewriterText from '@/components/TypewriterText';
import GradientText from '@/components/GradientText';
import AnimatedCounter from '@/components/AnimatedCounter';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <motion.div
                className={styles.content}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <motion.div
                    className={styles.photoWrapper}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    <img src="/images/amir.jpg" alt="Amiruddin" className={styles.photo} />
                </motion.div>

                <motion.h1
                    className={styles.name}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                >
                    <GradientText>
                        AMIRUDDIN ARSYAD
                    </GradientText>
                </motion.h1>

                <motion.div
                    className={styles.roleWrapper}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                >
                    <div className={styles.line}></div>
                    <p className={styles.role}>
                        <TypewriterText
                            texts={['FULLSTACK DEVELOPER', 'CTO', 'BUILDER', 'CREATOR']}
                            speed={80}
                            pauseDuration={1500}
                        />
                    </p>
                    <div className={styles.line}></div>
                </motion.div>

                <motion.div
                    className={styles.stats}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                >
                    <div className={styles.stat}>
                        <span className={styles.statNum}>
                            <AnimatedCounter end={33} suffix="K+" duration={2} />
                        </span>
                        <span className={styles.statLabel}>LINES</span>
                    </div>
                    <div className={styles.divider}></div>
                    <div className={styles.stat}>
                        <span className={styles.statNum}>
                            <AnimatedCounter end={2} suffix="M+" duration={2} />
                        </span>
                        <span className={styles.statLabel}>MESSAGES</span>
                    </div>
                    <div className={styles.divider}></div>
                    <div className={styles.stat}>
                        <span className={styles.statNum}>
                            <AnimatedCounter end={15} duration={1.5} />
                        </span>
                        <span className={styles.statLabel}>YEARS OLD</span>
                    </div>
                </motion.div>

                <motion.div
                    className={styles.scroll}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                >
                    <div className={styles.scrollLine}></div>
                    <span>SCROLL</span>
                </motion.div>
            </motion.div>
        </section>
    );
}
