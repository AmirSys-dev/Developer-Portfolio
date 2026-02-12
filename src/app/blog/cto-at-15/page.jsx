'use client';
import { motion } from 'framer-motion';
import styles from '../telegram-bot-architecture/article.module.css';

export default function CTOAt15() {
    return (
        <div className={styles.container}>
            <motion.article
                className={styles.article}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                <motion.div
                    className={styles.header}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    <div className={styles.meta}>
                        <span className={styles.category}>Career</span>
                        <span className={styles.date}>Oct 10, 2023</span>
                        <span className={styles.readTime}>8 min read</span>
                    </div>
                    <h1 className={styles.title}>What It's Like Being a CTO at 15 Years Old</h1>
                    <p className={styles.subtitle}>
                        The challenges, victories, and reality of leading a technical team while still in school
                    </p>
                </motion.div>

                <motion.div
                    className={styles.content}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <h2>How It Started</h2>
                    <p>
                        "So... you're the CTO?" The supplier on the other end of the Zoom call sounded confused.
                        I couldn't blame him. Here I was, 15 years old, explaining our technical infrastructure and
                        integration requirements for a multi-thousand dollar contract.
                    </p>
                    <p>
                        This is my reality as the CTO of <strong>Cexistore</strong>, a game items e-commerce platform.
                        I lead the tech team, make architecture decisions, and yes, I still have homework due tomorrow.
                    </p>

                    <h2>The Role</h2>
                    <p>
                        As CTO, I'm responsible for:
                    </p>
                    <ul>
                        <li><strong>Technical Strategy:</strong> Choosing technologies and architectural direction</li>
                        <li><strong>Team Leadership:</strong> Managing 3 developers (all older than me)</li>
                        <li><strong>Code Review:</strong> Ensuring code quality and best practices</li>
                        <li><strong>Infrastructure:</strong> Managing servers, deployments, and monitoring</li>
                        <li><strong>Product Development:</strong> Building new features and fixing bugs</li>
                        <li><strong>Vendor Relations:</strong> Negotiating with technical partners</li>
                    </ul>

                    <h2>A Typical Day</h2>

                    <h3>6:30 AM - Morning Routine</h3>
                    <p>
                        Wake up, check Slack for urgent issues. Our monitoring system sends alerts to my phone.
                        If the server is down, I know before I brush my teeth.
                    </p>

                    <h3>7:30 AM - School</h3>
                    <p>
                        Yes, I still go to school. Math class, physics, chemistry - the usual. My phone is on silent
                        but I check it during breaks for critical issues.
                    </p>

                    <h3>2:00 PM - After School</h3>
                    <p>
                        Quick lunch, then straight to my computer. Check the pull requests that came in during school hours.
                    </p>

                    <h3>3:00 PM - Daily Standup</h3>
                    <p>
                        15-minute video call with the team. What everyone's working on, any blockers, priorities for today.
                    </p>

                    <h3>3:30 PM - Deep Work</h3>
                    <p>
                        3-4 hours of focused coding. Building features, reviewing code, fixing bugs, writing docs.
                    </p>

                    <h3>7:30 PM - Homework & Dinner</h3>
                    <p>
                        Family time and school work. Sometimes I'm debugging production issues while solving calculus problems.
                    </p>

                    <h3>10:00 PM - Final Check</h3>
                    <p>
                        Review the day's deployments, check Grafana dashboards, respond to team messages. Plan tomorrow's work.
                    </p>

                    <h2>The Challenges</h2>

                    <h3>1. Age Bias</h3>
                    <p>
                        "You're how old?" It's exhausting to constantly prove yourself. Some people don't take you seriously
                        until you show them what you can do.
                    </p>
                    <p>
                        <strong>My solution:</strong> Over-deliver. Let the work speak louder than my age. Ship excellent code,
                        maintain 99.9% uptime, deliver features on time.
                    </p>

                    <h3>2. Leading Older Team Members</h3>
                    <p>
                        My developers are 18-23 years old. How do you lead people older than you without seeming arrogant?
                    </p>
                    <p>
                        <strong>My approach:</strong> Respect their experience, focus on collaboration, not hierarchy. I don't say
                        "Do this because I'm the CTO." I explain the technical reasoning and we discuss solutions together.
                    </p>

                    <h3>3. Work-Life-School Balance</h3>
                    <p>
                        Juggling exams, team meetings, and production incidents is brutal. I've had to fix critical bugs
                        during exam week. I've skipped parties to ship features.
                    </p>
                    <p>
                        <strong>Reality check:</strong> Sometimes school suffers. Sometimes the startup suffers. Perfect balance
                        doesn't exist. I just try to not let either fail completely.
                    </p>

                    <h3>4. Imposter Syndrome</h3>
                    <p>
                        Am I actually good enough for this role? Am I making the right technical decisions? What if I mess up
                        and the whole platform crashes?
                    </p>
                    <p>
                        <strong>The truth:</strong> Everyone feels this way sometimes. Even experienced CTOs. I focus on learning,
                        ask for help when needed, and remember that making mistakes is how I improve.
                    </p>

                    <h2>What I've Learned</h2>

                    <h3>Technical Skills Are Just the Start</h3>
                    <p>
                        Being a good developer doesn't automatically make you a good CTO. Leadership, communication,
                        strategic thinking - these matter just as much as coding skills.
                    </p>

                    <h3>Documentation Saves Lives</h3>
                    <p>
                        When I'm in school and something breaks, good documentation means the team can fix it without me.
                        I now document everything obsessively.
                    </p>

                    <h3>Delegate or Die</h3>
                    <p>
                        I can't do everything myself. Learning to delegate was hard - I used to think "I can just do it faster."
                        But that doesn't scale. Now I empower the team to own their features.
                    </p>

                    <h3>Users Don't Care About Cool Tech</h3>
                    <p>
                        I wanted to rebuild everything in Rust because it's fast and cool. Reality check: Node.js works fine
                        and we already know it. Premature optimization wastes time. Ship features users want.
                    </p>

                    <h2>The Victories</h2>

                    <h3>Zero Downtime Deployments</h3>
                    <p>
                        Built a CI/CD pipeline that lets us deploy 10+ times a day without users noticing. Kubernetes magic.
                    </p>

                    <h3>Team Growth</h3>
                    <p>
                        One of our junior developers just shipped a major feature independently. Seeing team members level up
                        is incredibly rewarding.
                    </p>

                    <h3>Scaling Success</h3>
                    <p>
                        Handled a 10x traffic spike during a flash sale. The infrastructure I designed held up perfectly.
                        That feeling when your architecture works under pressure - unmatched.
                    </p>

                    <h3>Recognition</h3>
                    <p>
                        Our CEO telling me "I trust your technical judgment" hit different. Earned respect feels better than
                        any title.
                    </p>

                    <h2>Advice for Young Developers</h2>

                    <div className={styles.highlight}>
                        <h3>1. Age is Just a Number</h3>
                        <p>
                            Don't let it hold you back. If you can deliver value, your age doesn't matter. Focus on building
                            skills and shipping products.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>2. Build in Public</h3>
                        <p>
                            Share your work on GitHub. Write blog posts. Make YouTube videos. Your portfolio speaks louder
                            than your resume.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>3. Find Mentors</h3>
                        <p>
                            Connect with experienced developers. Ask questions. Most seniors love helping motivated juniors.
                            I wouldn't be here without the people who guided me.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>4. Start Small, Think Big</h3>
                        <p>
                            You don't need to build the next Facebook. Start with a problem you can solve, ship it, iterate.
                            Small wins compound into big success.
                        </p>
                    </div>

                    <h2>The Reality Check</h2>
                    <p>
                        Being a young CTO sounds cool on paper. The reality includes:
                    </p>
                    <ul>
                        <li>Missing family dinners for emergency deployments</li>
                        <li>Answering work messages during school breaks</li>
                        <li>Sacrificing weekend gaming sessions to fix bugs</li>
                        <li>Constantly feeling like you're behind (on homework AND work)</li>
                        <li>Dealing with stress that most 15-year-olds don't have</li>
                    </ul>

                    <h2>Is It Worth It?</h2>
                    <p>
                        <strong>Yes. Absolutely yes.</strong>
                    </p>
                    <p>
                        The learning is exponential. The challenges force me to level up fast. The responsibility makes me
                        mature quicker. The experience will open doors most people don't get until their 20s or 30s.
                    </p>
                    <p>
                        But it comes with sacrifices. I miss out on some "normal teenage stuff." My friends are playing games
                        while I'm debugging production issues. That's the trade-off.
                    </p>

                    <h2>Looking Forward</h2>
                    <p>
                        I'm still learning. Still making mistakes. Still growing. Being CTO at 15 doesn't mean I have all
                        the answers - it means I'm willing to figure them out.
                    </p>
                    <p>
                        Some days I feel like a fraud. Other days I feel invincible. Most days, I'm just a kid who loves
                        building stuff and somehow ended up leading a tech team.
                    </p>
                    <p>
                        <strong>And honestly? I wouldn't have it any other way.</strong>
                    </p>

                    <div className={styles.tags}>
                        <span className={styles.tag}>Leadership</span>
                        <span className={styles.tag}>Career</span>
                        <span className={styles.tag}>Personal</span>
                        <span className={styles.tag}>CTO</span>
                    </div>
                </motion.div>
            </motion.article>
        </div>
    );
}
