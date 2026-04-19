'use client';
import { useRef } from 'react';
import styles from './about.module.css';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code2, MessageSquare, Users, Activity, Monitor, Server, Database, Container } from 'lucide-react';

const journey = [
    { year: '2019', title: 'Started Coding', desc: 'Began learning programming at age 10, started with Python and basic web development' },
    { year: '2020', title: 'First Projects', desc: 'Built my first Discord bots and simple web applications for friends' },
    { year: '2021', title: 'Telegram Bot', desc: 'Started developing the massive Telegram Bot project that would grow to 33K+ lines' },
    { year: '2022', title: 'Founded Cexistore', desc: 'Co-founded Cexistore with Madzz and Fathan, became CTO' },
    { year: '2023', title: 'Game Store Launch', desc: 'Launched the Game Store platform serving 500+ transactions' },
    { year: '2024', title: 'Kubernetes & Scale', desc: 'Implemented production Kubernetes infrastructure, managing 50+ pods' }
];

const skillCategories = [
    { name: 'Frontend', icon: Monitor, items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
    { name: 'Backend', icon: Server, items: ['Node.js', 'Express', 'Python', 'REST APIs', 'GraphQL'] },
    { name: 'Database', icon: Database, items: ['MongoDB', 'PostgreSQL', 'Redis', 'Prisma'] },
    { name: 'DevOps', icon: Container, items: ['Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Linux'] }
];

const achievements = [
    { number: '33K+', label: 'Lines of Code', desc: 'In my main Telegram Bot project', icon: Code2 },
    { number: '2M+', label: 'Messages', desc: 'Processed by my bots', icon: MessageSquare },
    { number: '10K+', label: 'Users', desc: 'Across all platforms', icon: Users },
    { number: '99.9%', label: 'Uptime', desc: 'Production systems reliability', icon: Activity }
];

const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
};

export default function About() {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start start', 'end end']
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, -30]);

    return (
        <div ref={container} className={styles.container}>
            <motion.div className={styles.hero}>
                <div className={styles.heroGrid}>
                    <div className={styles.heroText}>
                        <motion.div
                            className={styles.labelBox}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className={styles.labelLine}></div>
                            <span className={styles.label}>ABOUT ME</span>
                        </motion.div>

                        <motion.h1
                            className={styles.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        >
                            AMIRUDDIN
                            <br />
                            ARSYAD
                        </motion.h1>

                        <motion.p
                            className={styles.intro}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6, duration: 0.5 }}
                        >
                            15-YEAR-OLD FULLSTACK DEVELOPER
                            <br />
                            CTO AT CEXISTORE
                            <br />
                            BASED IN MALAYSIA
                        </motion.p>
                    </div>

                    <motion.div
                        className={styles.heroImage}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        style={{ y }}
                    >
                        <div className={styles.imageWrapper}>
                            <img
                                src="/images/amir.jpg"
                                alt="Amiruddin"
                                className={styles.photo}
                            />
                            <div className={styles.imageOutline}></div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            <div className={styles.content}>
                <motion.div className={styles.story} {...fadeUp}>
                    <h2 className={styles.sectionTitle}>MY STORY</h2>
                    <div className={styles.storyGrid}>
                        <div className={styles.storyBlock}>
                            <h3>The Beginning</h3>
                            <p>
                                I started coding at 10 years old, driven by curiosity about how technology works.
                                What began as simple Python scripts quickly evolved into a passion for building real,
                                functional applications that solve actual problems.
                            </p>
                        </div>
                        <div className={styles.storyBlock}>
                            <h3>The Growth</h3>
                            <p>
                                Over the years, I've moved from basic projects to enterprise-level systems. My Telegram
                                Bot handles 2M+ messages, my Game Store serves hundreds of customers, and I manage
                                production Kubernetes infrastructure with 99.9% uptime.
                            </p>
                        </div>
                        <div className={styles.storyBlock}>
                            <h3>Today</h3>
                            <p>
                                As CTO at Cexistore, I lead our technical direction alongside Madzz and Fathan.
                                We're building innovative solutions while I continue to learn, grow, and push the
                                boundaries of what's possible at my age.
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div className={styles.achievements} {...fadeUp}>
                    <h2 className={styles.sectionTitle}>ACHIEVEMENTS</h2>
                    <div className={styles.achievementsGrid}>
                        {achievements.map((achievement, i) => {
                            const Icon = achievement.icon;
                            return (
                                <motion.div
                                    key={i}
                                    className={styles.achievementCard}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <div className={styles.achievementIcon}>
                                        <Icon size={20} />
                                    </div>
                                    <span className={styles.achievementNumber}>{achievement.number}</span>
                                    <span className={styles.achievementLabel}>{achievement.label}</span>
                                    <span className={styles.achievementDesc}>{achievement.desc}</span>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                <motion.div className={styles.journey} {...fadeUp}>
                    <h2 className={styles.sectionTitle}>MY JOURNEY</h2>
                    <div className={styles.timeline}>
                        {journey.map((item, i) => (
                            <motion.div
                                key={i}
                                className={styles.journeyItem}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <div className={styles.journeyYear}>{item.year}</div>
                                <div className={styles.journeyContent}>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div className={styles.skills} {...fadeUp}>
                    <h2 className={styles.sectionTitle}>TECH STACK</h2>
                    <div className={styles.skillsGrid}>
                        {skillCategories.map((category, i) => {
                            const Icon = category.icon;
                            return (
                                <motion.div
                                    key={category.name}
                                    className={styles.skillCategory}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <div className={styles.categoryHeader}>
                                        <div className={styles.categoryIcon}>
                                            <Icon size={18} />
                                        </div>
                                        <h3 className={styles.categoryTitle}>{category.name}</h3>
                                    </div>
                                    <div className={styles.skillList}>
                                        {category.items.map((skill) => (
                                            <span key={skill} className={styles.skillTag}>
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                <motion.div
                    className={styles.team}
                    {...fadeUp}
                >
                    <div className={styles.logoWrapper}>
                        <img
                            src="/images/cexistore.jpg"
                            alt="Cexistore"
                            className={styles.teamLogo}
                        />
                    </div>
                    <h2 className={styles.teamName}>CEXISTORE</h2>
                    <p className={styles.tagline}>SALES ONLINE AND CHEAPS</p>
                    <p className={styles.teamDesc}>
                        Leading a team of talented developers building innovative e-commerce
                        and platform solutions. Together with Madzz and Fathan, we create products
                        that make a real impact.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
