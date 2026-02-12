'use client';
import { motion } from 'framer-motion';
import styles from '../telegram-bot-architecture/article.module.css';

export default function CodingJourney() {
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
                        <span className={styles.category}>Personal</span>
                        <span className={styles.date}>Sep 5, 2023</span>
                        <span className={styles.readTime}>11 min read</span>
                    </div>
                    <h1 className={styles.title}>My 5-Year Coding Journey: From Python to Production</h1>
                    <p className={styles.subtitle}>
                        How I went from writing basic scripts to managing enterprise systems, and what I learned along the way
                    </p>
                </motion.div>

                <motion.div
                    className={styles.content}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <h2>2019: The Beginning - Age 10</h2>
                    <p>
                        It started with a YouTube video. Some guy showing how to make a calculator in Python. I copied the code
                        exactly, ran it, and when it worked - I was hooked.
                    </p>

                    <div className={styles.codeBlock}>
                        <pre>{`# My first real program
print("Simple Calculator")
num1 = int(input("Enter first number: "))
num2 = int(input("Enter second number: "))
result = num1 + num2
print("Result:", result)`}</pre>
                    </div>

                    <p>
                        That simple program felt like magic. I could make the computer do what I wanted. I spent the next 3 months
                        following every Python tutorial I could find.
                    </p>

                    <h3>Early Projects</h3>
                    <ul>
                        <li>To-do list app</li>
                        <li>Number guessing game</li>
                        <li>Random password generator</li>
                        <li>Basic quiz program</li>
                    </ul>

                    <h2>2020: Web Development - Age 11</h2>
                    <p>
                        Python was cool, but I wanted to build actual websites. Discovered HTML, CSS, and JavaScript.
                    </p>

                    <h3>First Website</h3>
                    <p>
                        A personal profile page. Terrible design, broken layout on mobile, but it was MINE and it was on the internet.
                    </p>

                    <div className={styles.codeBlock}>
                        <pre>{`<!-- My actual first website 😂 -->
<html>
<head>
  <title>My Cool Website</title>
  <style>
    body { background: black; color: lime; }
    h1 { color: red; text-align: center; }
  </style>
</head>
<body>
  <h1>Welcome to My Website!</h1>
  <p>This is my first website. It's pretty cool.</p>
  <marquee>Follow me on Instagram!</marquee>
</body>
</html>`}</pre>
                    </div>

                    <p>
                        Yes, I used <code>&lt;marquee&gt;</code>. Yes, I had lime text on black background. We all start somewhere.
                    </p>

                    <h3>Learning JavaScript</h3>
                    <p>
                        JavaScript was harder. Variables, functions, DOM manipulation - it took months to really understand.
                        But once it clicked, I built:
                    </p>
                    <ul>
                        <li>Interactive calculator</li>
                        <li>Random quote generator</li>
                        <li>Simple to-do app</li>
                        <li>Image slider</li>
                    </ul>

                    <h2>2021: Real Projects - Age 12</h2>
                    <p>
                        This year changed everything. I learned Node.js and built my first real application - a Discord bot
                        for my gaming server.
                    </p>

                    <h3>The Discord Bot</h3>
                    <p>
                        500+ lines of code. Commands for moderation, fun features, even a leveling system. My friends actually
                        used it daily. That felt incredible.
                    </p>

                    <div className={styles.codeBlock}>
                        <pre>{`// My first bot command
client.on('message', message => {
  if (message.content === '!ping') {
    message.reply('Pong!');
  }
  
  if (message.content === '!help') {
    message.channel.send('Available commands: !ping, !help, !roll');
  }
  
  if (message.content === '!roll') {
    const num = Math.floor(Math.random() * 100) + 1;
    message.channel.send(\`You rolled: \${num}\`);
  }
});`}</pre>
                    </div>

                    <h3>Learning Backend</h3>
                    <p>
                        Discovered Express.js. Built a simple blog with:
                    </p>
                    <ul>
                        <li>User authentication</li>
                        <li>Post creation/editing</li>
                        <li>Comments system</li>
                        <li>File uploads</li>
                    </ul>

                    <p>
                        Had no clue about security. Stored passwords in plaintext. SQL injection vulnerabilities everywhere.
                        But hey, I was learning.
                    </p>

                    <h2>2022: Getting Serious - Age 13</h2>
                    <p>
                        Started thinking long-term. If I want to be a professional developer, I need to learn properly.
                    </p>

                    <h3>Learned React</h3>
                    <p>
                        Component-based thinking was weird at first. JSX looked like blasphemy. But after building a few projects,
                        React became my go-to.
                    </p>

                    <h3>First Freelance Project</h3>
                    <p>
                        A local small business needed a website. They paid me $150. My first money from coding!
                    </p>
                    <p>
                        It was a simple landing page, but to them it was professional and exactly what they needed.
                        That taught me: you don't need to be an expert to provide value.
                    </p>

                    <h3>Database Skills</h3>
                    <p>
                        Learned PostgreSQL and MongoDB. Built a full-stack inventory management system for a school project
                        that actually got deployed.
                    </p>

                    <h2>2023: Professional Level - Age 14</h2>
                    <p>
                        This is when things exploded. Started working on real production systems.
                    </p>

                    <h3>The Telegram Bot Project</h3>
                    <p>
                        Built a Telegram bot that handles 2M+ messages. 33K+ lines of code. Production-ready with error handling,
                        monitoring, and scaling.
                    </p>

                    <h3>Learning DevOps</h3>
                    <ul>
                        <li>Docker for containerization</li>
                        <li>Kubernetes for orchestration</li>
                        <li>GitHub Actions for CI/CD</li>
                        <li>Monitoring with Prometheus & Grafana</li>
                    </ul>

                    <h3>Started Cexistore</h3>
                    <p>
                        Built an entire e-commerce platform from scratch. Next.js, PostgreSQL, payment integration, admin panel.
                        Built and launched the Game Store platform as a supplier.
                    </p>

                    <h2>2024: CTO Role - Age 15</h2>
                    <p>
                        Became the CTO of Cexistore. Now I:
                    </p>
                    <ul>
                        <li>Lead a team of 3 developers</li>
                        <li>Make architectural decisions</li>
                        <li>Manage production infrastructure</li>
                        <li>Review code and mentor juniors</li>
                        <li>Plan technical roadmap</li>
                    </ul>

                    <h2>Key Milestones</h2>
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                        <thead>
                            <tr style={{ background: 'rgba(0, 105, 148, 0.1)' }}>
                                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid var(--color-primary)' }}>Year</th>
                                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid var(--color-primary)' }}>Age</th>
                                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid var(--color-primary)' }}>Achievement</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>2019</td>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>10</td>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>First Python program</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>2020</td>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>11</td>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>First website online</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>2021</td>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>12</td>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>First Discord bot deployed</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>2022</td>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>13</td>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>First paid project ($150)</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>2023</td>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>14</td>
                                <td style={{ padding: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Launched Cexistore (Game Key Supplier)</td>
                            </tr>
                            <tr>
                                <td style={{ padding: '12px' }}>2024</td>
                                <td style={{ padding: '12px' }}>15</td>
                                <td style={{ padding: '12px' }}>Became CTO, leading 3 developers</td>
                            </tr>
                        </tbody>
                    </table>

                    <h2>What I've Learned</h2>

                    <div className={styles.highlight}>
                        <h3>1. Perfect is the Enemy of Done</h3>
                        <p>
                            Ship messy code that works. Iterate later. Most of my early projects were terrible code, but they taught
                            me more than any tutorial.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>2. Build What You Need</h3>
                        <p>
                            Best projects solve your own problems. My Discord bot, my e-commerce platform - I built them because
                            I needed them.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>3. Learning Never Stops</h3>
                        <p>
                            5 years in and I still feel like I know nothing. New frameworks, languages, tools - the learning
                            never ends. Embrace it.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>4. Fundamentals Over Frameworks</h3>
                        <p>
                            Frameworks come and go. Understanding JavaScript, HTTP, databases, algorithms - these stay relevant forever.
                        </p>
                    </div>

                    <h2>Tech Stack Evolution</h2>

                    <h3>2019-2020</h3>
                    <ul>
                        <li>Python (beginner)</li>
                        <li>HTML, CSS, JavaScript (basics)</li>
                    </ul>

                    <h3>2021-2022</h3>
                    <ul>
                        <li>Node.js & Express</li>
                        <li>React</li>
                        <li>MongoDB & PostgreSQL</li>
                        <li>Git & GitHub</li>
                    </ul>

                    <h3>2023-2024</h3>
                    <ul>
                        <li>Next.js (App Router)</li>
                        <li>Docker & Kubernetes</li>
                        <li>TypeScript</li>
                        <li>Redis, RabbitMQ</li>
                        <li>CI/CD (GitHub Actions)</li>
                        <li>Monitoring (Prometheus, Grafana)</li>
                    </ul>

                    <h2>Biggest Mistakes</h2>

                    <h3>1. Tutorial Hell</h3>
                    <p>
                        Spent 6 months watching tutorials without building anything. Learning happens when you CODE, not when you watch.
                    </p>

                    <h3>2. Not Learning Git Early</h3>
                    <p>
                        Lost entire projects because I didn't use version control. Learn Git on day 1. Future you will thank present you.
                    </p>

                    <h3>3. Ignoring Fundamentals</h3>
                    <p>
                        Jumped to frameworks without understanding JavaScript properly. Had to go back and learn the basics later.
                    </p>

                    <h3>4. No Code Review</h3>
                    <p>
                        Coded alone for 2 years. When I finally got code reviewed - realized how bad my code was. Get feedback early.
                    </p>

                    <h2>Resources That Helped</h2>
                    <ul>
                        <li><strong>FreeCodeCamp:</strong> Structured learning</li>
                        <li><strong>YouTube:</strong> Traversy Media, Web Dev Simplified, Fireship</li>
                        <li><strong>Documentation:</strong> MDN, Official Docs (best resource!)</li>
                        <li><strong>Practice:</strong> Building real projects</li>
                        <li><strong>Community:</strong> Discord servers, Reddit, Twitter</li>
                    </ul>

                    <h2>Advice for Beginners</h2>

                    <h3>Just Start</h3>
                    <p>
                        Don't wait for the "perfect" tutorial or course. Pick a project and start building. Google when you get stuck.
                    </p>

                    <h3>Build Projects</h3>
                    <p>
                        To-do apps, weather apps, clones of popular sites. Boring projects teach essential skills. Build 10 before
                        attempting something complex.
                    </p>

                    <h3>Share Your Work</h3>
                    <p>
                        Put code on GitHub. Write blog posts. Tweet your progress. Accountability and feedback accelerate learning.
                    </p>

                    <h3>Embrace Confusion</h3>
                    <p>
                        Feeling lost is normal. Struggling means you're learning. The confusion eventually becomes clarity.
                    </p>

                    <h2>Looking Forward</h2>
                    <p>
                        After 5 years, I'm just getting started. Currently learning:
                    </p>
                    <ul>
                        <li>Go lang for high-performance services</li>
                        <li>Machine Learning basics</li>
                        <li>System design and architecture</li>
                        <li>Mobile development (Flutter)</li>
                    </ul>

                    <h2>Final Thoughts</h2>
                    <p>
                        From a 10-year-old copying calculator code to a 15-year-old CTO managing production systems - it's been
                        a wild journey.
                    </p>
                    <p>
                        If you're starting out: you're exactly where I was 5 years ago. Confused, excited, overwhelmed.
                        That's perfect. Keep building. Keep shipping. Keep learning.
                    </p>
                    <p>
                        <strong>The best time to start coding was 5 years ago. The second best time is now.</strong>
                    </p>

                    <div className={styles.tags}>
                        <span className={styles.tag}>Journey</span>
                        <span className={styles.tag}>Learning</span>
                        <span className={styles.tag}>Growth</span>
                        <span className={styles.tag}>Career</span>
                    </div>
                </motion.div>
            </motion.article>
        </div>
    );
}
