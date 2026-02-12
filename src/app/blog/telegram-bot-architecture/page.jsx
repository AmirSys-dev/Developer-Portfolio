'use client';
import styles from './article.module.css';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function TelegramBotArticle() {
    return (
        <div className={styles.container}>
            <motion.div
                className={styles.header}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <Link href="/blog" className={styles.back}>← Back to Blog</Link>
                <span className={styles.category}>Development</span>
                <h1 className={styles.title}>Building a Telegram Bot That Handles 2M+ Messages</h1>
                <div className={styles.meta}>
                    <span>Jan 15, 2024</span>
                    <span>•</span>
                    <span>12 min read</span>
                </div>
            </motion.div>

            <motion.article
                className={styles.content}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                <h2>The Beginning</h2>
                <p>
                    In 2021, I started what would become my most ambitious project to date: a Telegram bot that would
                    eventually grow to 33,000+ lines of code and process over 2 million messages monthly. What started
                    as a simple automation tool evolved into a complex system handling real-time communications, data
                    processing, and user management at scale.
                </p>

                <h2>Architecture Overview</h2>
                <p>
                    The bot is built on Node.js, chosen for its event-driven architecture and excellent async handling.
                    Here's the technical stack:
                </p>
                <ul>
                    <li><strong>Runtime:</strong> Node.js 18+ for optimal performance</li>
                    <li><strong>Database:</strong> MongoDB for flexible schema and fast reads</li>
                    <li><strong>Cache:</strong> Redis for session management and rate limiting</li>
                    <li><strong>API:</strong> Telegram Bot API with webhooks</li>
                    <li><strong>ML:</strong> TensorFlow.js for sentiment analysis</li>
                </ul>

                <h2>Scaling Challenges</h2>
                <p>
                    When you're processing 2 million messages per month, every inefficiency becomes critical. Here are
                    the main challenges I faced:
                </p>

                <h3>1. Rate Limiting</h3>
                <p>
                    Telegram enforces strict rate limits: 30 messages per second per chat, 20 messages per minute to
                    different users. Initially, I hit these limits constantly. Solution? Implemented a queue system
                    with Redis that batches messages and respects rate limits automatically.
                </p>

                <h3>2. Database Performance</h3>
                <p>
                    With millions of messages, MongoDB queries were getting slow. I implemented:
                </p>
                <ul>
                    <li>Compound indexes on frequently queried fields</li>
                    <li>Aggregation pipeline optimization</li>
                    <li>Read replicas for analytics queries</li>
                    <li>Data archival for messages older than 6 months</li>
                </ul>

                <h3>3. Memory Management</h3>
                <p>
                    Node.js has a default memory limit of ~1.5GB. With thousands of concurrent users, I was hitting
                    memory issues. Solutions included:
                </p>
                <ul>
                    <li>Implementing connection pooling</li>
                    <li>Using streams for large file processing</li>
                    <li>Proper cleanup of event listeners</li>
                    <li>Increasing heap size to 4GB for production</li>
                </ul>

                <h2>Advanced Features</h2>

                <h3>Machine Learning Integration</h3>
                <p>
                    One of the coolest features is AI-powered auto-responses. Using TensorFlow.js, I trained a model
                    to understand user intent and provide relevant automated responses. The training dataset included
                    50,000+ message pairs, achieving 87% accuracy on test data.
                </p>

                <h3>Real-time Analytics</h3>
                <p>
                    Built a dashboard showing:
                </p>
                <ul>
                    <li>Messages per second in real-time</li>
                    <li>User activity heatmaps</li>
                    <li>Response time metrics</li>
                    <li>Error rates and system health</li>
                </ul>

                <h3>Multi-language Support</h3>
                <p>
                    The bot supports 12 languages using i18n. Language detection is automatic based on user's Telegram
                    settings, with manual override available.
                </p>

                <h2>Code Structure</h2>
                <p>
                    With 33K lines of code, organization is crucial. Here's my structure:
                </p>
                <pre>
                    {`src/
  ├── commands/      # Command handlers (15K lines)
  ├── middleware/    # Auth, logging, rate limiting
  ├── models/        # MongoDB schemas
  ├── services/      # Business logic
  ├── utils/         # Helper functions
  ├── ml/            # Machine learning models
  └── workers/       # Background jobs`}
                </pre>

                <h2>Deployment & DevOps</h2>
                <p>
                    The bot runs on a Kubernetes cluster with:
                </p>
                <ul>
                    <li>3 replicas for high availability</li>
                    <li>Auto-scaling based on CPU/memory</li>
                    <li>Rolling updates for zero downtime</li>
                    <li>Prometheus + Grafana for monitoring</li>
                </ul>

                <h2>Key Learnings</h2>

                <h3>1. Start Simple, Scale Later</h3>
                <p>
                    Don't over-engineer early. My first version was 500 lines. I added complexity only when needed.
                </p>

                <h3>2. Monitor Everything</h3>
                <p>
                    You can't fix what you can't measure. Comprehensive logging and monitoring saved me countless hours.
                </p>

                <h3>3. Test in Production-like Environments</h3>
                <p>
                    Many issues only appear under real load. Staging environment with production data (sanitized) is essential.
                </p>

                <h3>4. Documentation is Critical</h3>
                <p>
                    With 33K lines, even I forget how things work. Good docs and code comments are not optional.
                </p>

                <h2>Performance Metrics</h2>
                <ul>
                    <li><strong>Response Time:</strong> Average 50ms</li>
                    <li><strong>Uptime:</strong> 99.8% (only 14 hours downtime in 3 years)</li>
                    <li><strong>Throughput:</strong> 2M+ messages/month</li>
                    <li><strong>Active Users:</strong> 10,000+</li>
                </ul>

                <h2>Conclusion</h2>
                <p>
                    Building this bot taught me more than any course could. Real production systems with real users
                    force you to care about reliability, performance, and user experience in ways pet projects never do.
                </p>
                <p>
                    If you're building something similar, start small, measure everything, and don't be afraid to
                    refactor as you learn. The codebase I have today looks nothing like what I started with, and
                    that's exactly how it should be.
                </p>

                <div className={styles.tags}>
                    <span>Node.js</span>
                    <span>Telegram</span>
                    <span>Architecture</span>
                    <span>Scaling</span>
                </div>
            </motion.article>
        </div>
    );
}
