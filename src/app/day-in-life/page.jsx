'use client';
import styles from './day-in-life.module.css';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const schedule = [
    { time: '06:00', title: 'Morning Routine', desc: 'Wake up, exercise, breakfast', icon: '🌅' },
    { time: '07:30', title: 'Code Review', desc: 'Go through PRs, plan daily tasks', icon: '📋' },
    { time: '09:00', title: 'Deep Work', desc: 'Focused development session', icon: '💻' },
    { time: '12:00', title: 'Lunch & Standup', desc: 'Team sync and discussions', icon: '👥' },
    { time: '13:30', title: 'Client Calls', desc: 'Video meetings, requirements', icon: '📞' },
    { time: '15:00', title: 'Feature Development', desc: 'Build new features', icon: '🎮' },
    { time: '17:00', title: 'DevOps Work', desc: 'Monitor servers, deployments', icon: '🔧' },
    { time: '18:00', title: 'Learning Time', desc: 'Study new technologies', icon: '📚' },
    { time: '20:00', title: 'Family Time', desc: 'Dinner, relax, recharge', icon: '🍽️' },
    { time: '21:00', title: 'Side Projects', desc: 'Personal coding projects', icon: '🧪' },
    { time: '22:30', title: 'Reading', desc: 'Tech blogs, documentation', icon: '📖' },
    { time: '23:30', title: 'Wind Down', desc: 'Final checks, sleep', icon: '🌙' }
];

const dailyStats = [
    { label: 'Coding Hours', value: 10, max: 12, icon: '💻' },
    { label: 'Coffee Cups', value: 5, max: 8, icon: '☕' },
    { label: 'Meetings', value: 3, max: 6, icon: '📞' },
    { label: 'Commits', value: 12, max: 20, icon: '🔄' }
];

export default function DayInLife() {
    const [currentTime, setCurrentTime] = useState({ h: 0, m: 0, s: 0 });
    const containerRef = useRef(null);
    const timelineRef = useRef(null);

    // Track timeline progress for the rope drawing
    const { scrollYProgress: timelineProgress } = useScroll({
        target: timelineRef,
        offset: ["start center", "end center"]
    });

    const pathLength = useSpring(timelineProgress, { stiffness: 400, damping: 90 });

    useEffect(() => {
        const tick = () => {
            const now = new Date();
            setCurrentTime({ h: now.getHours(), m: now.getMinutes(), s: now.getSeconds() });
        };
        tick();
        const interval = setInterval(tick, 1000);
        return () => clearInterval(interval);
    }, []);

    // Generate rope path: M center,0 ... zig-zag down ...
    // Using a fixed width for the SVG container (e.g. 600px wide) enables easy coordinate math.
    // CSS will handle scaling the SVG to fit the screen.
    const generatePath = () => {
        const itemHeight = 200; // Vertical distance between items in the rope
        const width = 600;
        const center = width / 2;
        const offset = 180; // How far L/R the rope swings

        let path = `M ${center} 0`;

        schedule.forEach((_, i) => {
            const y = (i + 1) * itemHeight;
            // Alternating targets: Even indices go Left, Odd go Right? 
            // OR: Timeline items alternate, rope visits them.
            // Let's say: Item 0 is Left, Item 1 is Right.
            // Rope needs to swing to Left (center - offset) then Right (center + offset).

            const x = i % 2 === 0 ? center - offset : center + offset;

            // Previous point
            const prevY = i * itemHeight;
            const prevX = i === 0 ? center : (i % 2 !== 0 ? center - offset : center + offset);

            // Control points for Bezier curve
            const cp1x = prevX;
            const cp1y = prevY + itemHeight * 0.5;
            const cp2x = x;
            const cp2y = y - itemHeight * 0.5;

            path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x} ${y}`;
        });

        // Add a final tail
        path += ` L ${center} ${schedule.length * itemHeight + 100}`;

        return path;
    };

    const [particles, setParticles] = useState([]);

    useEffect(() => {
        // Generate particles only on client-side to avoid hydration mismatch
        setParticles([...Array(15)].map(() => ({
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${10 + Math.random() * 10}s`
        })));
    }, []);

    return (
        <div className={styles.page} ref={containerRef}>
            {/* Background Particles */}
            <div className={styles.particles}>
                {particles.map((p, i) => (
                    <div key={i} className={styles.particle} style={p} />
                ))}
            </div>

            {/* Hero */}
            <section className={styles.hero}>
                <motion.div>
                    <motion.div
                        className={styles.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        DAILY ROUTINE
                    </motion.div>

                    <motion.h1
                        className={styles.title}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        A DAY IN<br /><span className={styles.accent}>MY LIFE</span>
                    </motion.h1>

                    <motion.p
                        className={styles.subtitle}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                    >
                        15-year-old CTO balancing code, leadership, and continuous learning.
                    </motion.p>

                    <motion.div
                        className={styles.liveTime}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.8, type: "spring" }}
                    >
                        <span className={styles.pulse}></span>
                        <span className={styles.time}>
                            {String(currentTime.h).padStart(2, '0')}:{String(currentTime.m).padStart(2, '0')}:{String(currentTime.s).padStart(2, '0')}
                        </span>
                    </motion.div>
                </motion.div>
            </section>

            {/* Daily Stats */}
            <section className={styles.section}>
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Daily Statistics
                </motion.h2>

                <div className={styles.statsGrid}>
                    {dailyStats.map((stat, i) => (
                        <motion.div
                            key={i}
                            className={styles.statCard}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
                        >
                            <span className={styles.icon}>{stat.icon}</span>
                            <span className={styles.value}>{stat.value}</span>
                            <span className={styles.label}>{stat.label}</span>
                            <div className={styles.bar}>
                                <motion.div
                                    className={styles.fill}
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${(stat.value / stat.max) * 100}%` }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + i * 0.1, duration: 1, ease: "easeOut" }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Winding Rope Timeline */}
            <section className={styles.timelineSection} ref={timelineRef}>
                <h2 className={styles.sectionTitle}>The Journey</h2>

                <div className={styles.ropeContainer}>
                    {/* SVG Rope */}
                    <svg className={styles.ropeSvg} viewBox={`0 0 600 ${schedule.length * 200 + 200}`} preserveAspectRatio="xMidYMin meet">
                        {/* Background Path (Ghost Rope) */}
                        <path
                            d={generatePath()}
                            fill="none"
                            stroke="rgba(255, 255, 255, 0.05)"
                            strokeWidth="4"
                        />
                        {/* Animated Drawing Path */}
                        <motion.path
                            d={generatePath()}
                            fill="none"
                            stroke="var(--color-primary)"
                            strokeWidth="4"
                            style={{ pathLength }}
                            strokeLinecap="round"
                            strokeDasharray="0 1"
                        />
                    </svg>

                    <div className={styles.timelineItems}>
                        {schedule.map((item, i) => (
                            <motion.div
                                key={i}
                                className={`${styles.timelineItem} ${i % 2 === 0 ? styles.left : styles.right}`}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6 }}
                            >
                                <div className={styles.timelineCard}>
                                    <div className={styles.cardHeader}>
                                        <span className={styles.timeTag}>{item.time}</span>
                                        <span className={styles.cardIcon}>{item.icon}</span>
                                    </div>
                                    <h3 className={styles.cardTitle}>{item.title}</h3>
                                    <p className={styles.cardDesc}>{item.desc}</p>
                                </div>
                                {/* Connector Dot */}
                                <div className={styles.connector}>
                                    <div className={styles.connectorDot}></div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Closing */}
            <section className={styles.closing}>
                <motion.div
                    className={styles.closingCard}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    <h2>The Reality</h2>
                    <p>This schedule is ideal. Reality? Production breaks at 3 AM. Clients need urgent fixes. Some days I code 14 hours straight.</p>
                    <p>Being 15 in tech means constantly proving yourself. But it also means <strong>boundless energy, fresh perspectives, and fearlessness.</strong></p>
                    <div className={styles.signature}>
                        <span className={styles.name}>Amiruddin</span>
                        <span className={styles.role}>CTO @ Cexistore</span>
                    </div>
                </motion.div>
            </section>
        </div>
    );
}
