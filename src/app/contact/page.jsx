'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './contact.module.css';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState({ Submitted: false, error: '', success: false });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ submitted: true, error: '', success: false });

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!response.ok) throw new Error('Failed to send message');

            setStatus({ submitted: false, error: '', success: true });
            setFormData({ name: '', email: '', subject: '', message: '' });

            setTimeout(() => setStatus({ submitted: false, error: '', success: false }), 5000);
        } catch (error) {
            setStatus({ submitted: false, error: 'Failed to send message. Please try WhatsApp.', success: false });
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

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
                    <span className={styles.label}>LET'S CONNECT</span>
                </motion.div>

                <motion.h1
                    className={styles.title}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    GET IN TOUCH
                </motion.h1>

                <motion.p
                    className={styles.subtitle}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                >
                    Have a project in mind? Let's build something amazing together
                </motion.p>
            </motion.div>

            <div className={styles.content}>
                <div className={styles.grid}>
                    {/* Contact Form */}
                    <motion.div
                        className={styles.formSection}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 }}
                    >
                        <h2 className={styles.sectionTitle}>Send a Message</h2>

                        {status.success && (
                            <div className={styles.successMessage}>
                                ✅ Message sent successfully! I'll get back to you soon.
                            </div>
                        )}

                        {status.error && (
                            <div className={styles.errorMessage}>
                                ❌ {status.error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.formGroup}>
                                <label>Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Your name"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label>Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    placeholder="What's this about?"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label>Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="6"
                                    placeholder="Your message..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className={styles.submitBtn}
                                disabled={status.submitted}
                            >
                                {status.submitted ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div
                        className={styles.infoSection}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9 }}
                    >
                        <h2 className={styles.sectionTitle}>Contact Information</h2>

                        <div className={styles.contactCard}>
                            <div className={styles.contactNumber}>01</div>
                            <h3>Email</h3>
                            <a href="mailto:nbcgggh0@gmail.com">nbcgggh0@gmail.com</a>
                            <a href="mailto:cexistoreteam@gmail.com" style={{ marginTop: '5px', fontSize: '0.9em', opacity: 0.8 }}>cexistoreteam@gmail.com</a>
                        </div>

                        <div className={styles.contactCard}>
                            <div className={styles.contactNumber}>02</div>
                            <h3>Phone</h3>
                            <a href="tel:+601171341399">+60 11-7134 1399</a>
                        </div>

                        <div className={styles.contactCard}>
                            <div className={styles.contactNumber}>03</div>
                            <h3>WhatsApp</h3>
                            <a href="https://wa.me/601171341399" target="_blank" rel="noopener noreferrer">
                                Message on WhatsApp
                            </a>
                        </div>

                        <div className={styles.contactCard}>
                            <div className={styles.contactNumber}>04</div>
                            <h3>Telegram</h3>
                            <a href="https://t.me/colebrs" target="_blank" rel="noopener noreferrer">
                                @colebrs
                            </a>
                        </div>

                        <div className={styles.locationInfo}>
                            <h3>Location</h3>
                            <p>Malaysia 🇲🇾</p>
                            <p className={styles.timezone}>UTC+8 (MYT)</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
