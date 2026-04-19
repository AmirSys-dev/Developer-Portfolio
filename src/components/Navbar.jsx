'use client';
import styles from './Navbar.module.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, User, Briefcase, BookOpen, Camera, Mail, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeProvider';

const links = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'About', href: '/about', icon: User },
    { name: 'Work', href: '/work', icon: Briefcase },
    { name: 'Blog', href: '/blog', icon: BookOpen },
    { name: 'Life', href: '/day-in-life', icon: Camera },
    { name: 'Contact', href: '/contact', icon: Mail },
];

export default function Navbar() {
    const pathname = usePathname();
    const { theme, toggleTheme, mounted } = useTheme();

    return (
        <motion.nav
            className={styles.nav}
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className={styles.container}>
                <div className={styles.links}>
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`${styles.link} ${isActive ? styles.active : ''}`}
                            >
                                <motion.span
                                    className={styles.iconWrap}
                                    whileHover={{ scale: 1.15, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                                >
                                    <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
                                    {isActive && (
                                        <motion.span
                                            className={styles.indicator}
                                            layoutId="nav-indicator"
                                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                </motion.span>
                                <span className={styles.label}>{link.name}</span>
                            </Link>
                        );
                    })}

                    {mounted && (
                        <motion.button
                            className={styles.themeBtn}
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            whileHover={{ scale: 1.15, y: -2 }}
                            whileTap={{ scale: 0.9 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                        >
                            <motion.span
                                key={theme}
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                {theme === 'light' ? <Moon size={20} strokeWidth={1.8} /> : <Sun size={20} strokeWidth={1.8} />}
                            </motion.span>
                        </motion.button>
                    )}
                </div>
            </div>
        </motion.nav>
    );
}
