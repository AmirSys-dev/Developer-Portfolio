'use client';
import styles from '../blog.module.css';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Article3() {
    return (
        <div className={styles.articleContainer}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <Link href="/blog" className={styles.backLink}>← Back to Blog</Link>

                <div className={styles.articleMeta}>
                    <span className={styles.articleTag}>DevOps</span>
                    <span>Jan 15, 2026</span>
                    <span>12 min read</span>
                </div>

                <h1 className={styles.articleTitle}>Kubernetes for Beginners: A Practical Guide</h1>

                <div className={styles.articleContent}>
                    <p>Kubernetes can seem intimidating at first, but once you understand the core concepts, it becomes an incredibly powerful tool. Here's what I learned from setting up my own clusters.</p>

                    <h2>What is Kubernetes?</h2>
                    <p>Kubernetes (K8s) is a container orchestration platform. Think of it as a manager for your Docker containers - it handles deployment, scaling, and management automatically.</p>

                    <h2>Core Concepts</h2>
                    <ul>
                        <li><strong>Pods</strong> - The smallest unit, usually one container</li>
                        <li><strong>Deployments</strong> - Defines desired state for pods</li>
                        <li><strong>Services</strong> - Exposes pods to network traffic</li>
                        <li><strong>Ingress</strong> - Routes external traffic to services</li>
                        <li><strong>ConfigMaps/Secrets</strong> - Store configuration and sensitive data</li>
                    </ul>

                    <h2>Getting Started</h2>
                    <p>For learning, I recommend:</p>
                    <ol>
                        <li>Install Docker Desktop (includes Kubernetes)</li>
                        <li>Or use Minikube for local development</li>
                        <li>Learn kubectl commands</li>
                        <li>Deploy your first application</li>
                    </ol>

                    <h2>My Setup</h2>
                    <p>For my projects, I run:</p>
                    <ul>
                        <li>3-node cluster on DigitalOcean</li>
                        <li>Nginx Ingress Controller for routing</li>
                        <li>Cert-Manager for SSL certificates</li>
                        <li>Prometheus + Grafana for monitoring</li>
                    </ul>

                    <h2>Common Mistakes to Avoid</h2>
                    <ul>
                        <li>Not setting resource limits (causes instability)</li>
                        <li>Using :latest tags (unpredictable deployments)</li>
                        <li>Storing secrets in plain text</li>
                        <li>Not having proper health checks</li>
                    </ul>

                    <p>Kubernetes has a steep learning curve, but the payoff is worth it. Once set up, you have a production-grade infrastructure that can handle almost anything.</p>
                </div>
            </motion.div>
        </div>
    );
}
