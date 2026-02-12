'use client';
import styles from './Navbar.module.css';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'Home', href: '/' },
        { name: 'About', href: '/about' },
        { name: 'Work', href: '/work' },
        { name: 'Blog', href: '/blog' },
        { name: 'Day in Life', href: '/day-in-life' },

        { name: 'Contact', href: '/contact' }
    ];

    return (
        <motion.nav
            className={styles.nav}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100 }}
        >
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <motion.span
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                    >
                        AMIRUDDIN
                    </motion.span>
                </Link>

                <div className={styles.desktop}>
                    {links.map((link, i) => (
                        <motion.div
                            key={link.href}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Link href={link.href} className={styles.link}>
                                <motion.span
                                    whileHover={{ y: -2 }}
                                    transition={{ type: 'spring', stiffness: 400 }}
                                >
                                    {link.name}
                                </motion.span>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <motion.button
                    className={styles.burger}
                    onClick={() => setIsOpen(!isOpen)}
                    whileTap={{ scale: 0.9 }}
                >
                    <span className={isOpen ? styles.open : ''}></span>
                    <span className={isOpen ? styles.open : ''}></span>
                    <span className={isOpen ? styles.open : ''}></span>
                </motion.button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={styles.mobile}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {links.map((link, i) => (
                            <motion.div
                                key={link.href}
                                initial={{ x: -50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <Link
                                    href={link.href}
                                    className={styles.mobileLink}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
