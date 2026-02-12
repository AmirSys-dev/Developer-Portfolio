'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './not-found.module.css';

export default function NotFound() {
    return (
        <div className={styles.container}>
            <motion.div
                className={styles.content}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                {/* Animated 404  */}
                <motion.div className={styles.error404}>
                    <motion.span
                        animate={{
                            textShadow: [
                                '0 0 20px rgba(0, 105, 148, 0.8)',
                                '0 0 40px rgba(0, 105, 148, 0.4)',
                                '0 0 20px rgba(0, 105, 148, 0.8)'
                            ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        404
                    </motion.span>
                </motion.div>

                {/* Wave animation */}
                <div className={styles.waves}>
                    <motion.div
                        className={styles.wave}
                        animate={{
                            x: ['-100%', '100%']
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: 'linear'
                        }}
                    />
                    <motion.div
                        className={styles.wave}
                        animate={{
                            x: ['100%', '-100%']
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: 'linear'
                        }}
                        style={{ opacity: 0.5 }}
                    />
                </div>

                <motion.h1
                    className={styles.title}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    Lost in the Ocean
                </motion.h1>

                <motion.p
                    className={styles.description}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    This page seems to have drifted away into the deep sea...
                </motion.p>

                {/* Navigation suggestions */}
                <motion.div
                    className={styles.links}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                >
                    <Link href="/" className={styles.link}>
                        <motion.div
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            🏠 Back to Home
                        </motion.div>
                    </Link>
                    <Link href="/work" className={styles.link}>
                        <motion.div
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            💼 View Projects
                        </motion.div>
                    </Link>
                    <Link href="/blog" className={styles.link}>
                        <motion.div
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            📝 Read Blog
                        </motion.div>
                    </Link>
                    <Link href="/contact" className={styles.link}>
                        <motion.div
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            💬 Contact Me
                        </motion.div>
                    </Link>
                </motion.div>

                {/* Floating bubbles */}
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className={styles.bubble}
                        style={{
                            left: `${Math.random() * 100}%`,
                            width: `${20 + Math.random() * 40}px`,
                            height: `${20 + Math.random() * 40}px`
                        }}
                        animate={{
                            y: [0, -1000],
                            opacity: [0, 0.6, 0]
                        }}
                        transition={{
                            duration: 8 + Math.random() * 4,
                            repeat: Infinity,
                            delay: Math.random() * 5,
                            ease: 'easeOut'
                        }}
                    />
                ))}
            </motion.div>
        </div>
    );
}
