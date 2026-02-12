'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './NewsletterForm.module.css';

export default function NewsletterForm() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, success, error

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        // Simulate API call
        await new Promise(r => setTimeout(r, 1000));

        if (email.includes('@')) {
            setStatus('success');
            setEmail('');
        } else {
            setStatus('error');
        }
    };

    return (
        <motion.div
            className={styles.container}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
        >
            <h3 className={styles.title}>Stay Updated</h3>
            <p className={styles.subtitle}>Get notified about new articles and projects</p>

            <form onSubmit={handleSubmit} className={styles.form}>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className={styles.input}
                    disabled={status === 'loading'}
                />
                <motion.button
                    type="submit"
                    className={styles.button}
                    disabled={status === 'loading'}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
                </motion.button>
            </form>

            {status === 'success' && (
                <motion.p
                    className={styles.success}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    ✓ Thanks for subscribing!
                </motion.p>
            )}

            {status === 'error' && (
                <motion.p
                    className={styles.error}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    Please enter a valid email
                </motion.p>
            )}
        </motion.div>
    );
}
