'use client';
import { motion } from 'framer-motion';
import styles from '../telegram-bot-architecture/article.module.css';

export default function KubernetesProduction() {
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
                        <span className={styles.category}>DevOps</span>
                        <span className={styles.date}>Dec 28, 2023</span>
                        <span className={styles.readTime}>10 min read</span>
                    </div>
                    <h1 className={styles.title}>Deploying Production Apps to Kubernetes at 15</h1>
                    <p className={styles.subtitle}>
                        How I learned container orchestration, achieved 99.9% uptime, and what I wish I knew before starting
                    </p>
                </motion.div>

                <motion.div
                    className={styles.content}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <h2>The Beginning</h2>
                    <p>
                        When I first heard about Kubernetes, I thought it was overkill. "Why do I need orchestration for a few containers?"
                        I was wrong. Dead wrong. After my Telegram bot started handling thousands of concurrent users, Docker Compose wasn't
                        cutting it anymore.
                    </p>

                    <h2>Why Kubernetes?</h2>
                    <p>
                        The decision to move to Kubernetes came from three pain points:
                    </p>
                    <ul>
                        <li><strong>Zero-downtime deployments:</strong> I was tired of "Site under maintenance" messages</li>
                        <li><strong>Auto-scaling:</strong> Traffic spikes were killing my servers</li>
                        <li><strong>Self-healing:</strong> I wanted to sleep without worrying about crashes</li>
                    </ul>

                    <h2>The Learning Curve</h2>
                    <p>
                        Let me be honest - Kubernetes has a steep learning curve. Here's what I had to learn:
                    </p>

                    <div className={styles.codeBlock}>
                        <pre>{`# My first deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: telegram-bot
  labels:
    app: telegram-bot
spec:
  replicas: 3
  selector:
    matchLabels:
      app: telegram-bot
  template:
    metadata:
      labels:
        app: telegram-bot
    spec:
      containers:
      - name: bot
        image: amiruddin/telegram-bot:latest
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"`}</pre>
                    </div>

                    <h2>Key Concepts I Mastered</h2>

                    <h3>1. Pods & Deployments</h3>
                    <p>
                        Pods are the smallest deployable units in Kubernetes. A Deployment manages a set of identical Pods,
                        ensuring the desired number are running at all times.
                    </p>

                    <h3>2. Services & Ingress</h3>
                    <p>
                        Services expose your Pods to the network. Ingress manages external access to services, typically HTTP/HTTPS.
                    </p>

                    <div className={styles.codeBlock}>
                        <pre>{`# Service configuration
apiVersion: v1
kind: Service
metadata:
  name: telegram-bot-service
spec:
  selector:
    app: telegram-bot
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
  type: LoadBalancer`}</pre>
                    </div>

                    <h3>3. ConfigMaps & Secrets</h3>
                    <p>
                        Never hardcode configuration! ConfigMaps store non-sensitive data, Secrets store sensitive information
                        like API keys and database passwords.
                    </p>

                    <h2>Production Setup</h2>
                    <p>
                        Here's what my production Kubernetes cluster looks like:
                    </p>
                    <ul>
                        <li><strong>3 worker nodes</strong> on DigitalOcean (2 vCPU, 4GB RAM each)</li>
                        <li><strong>NGINX Ingress Controller</strong> for load balancing</li>
                        <li><strong>Cert-Manager</strong> for automatic SSL certificates</li>
                        <li><strong>Prometheus + Grafana</strong> for monitoring</li>
                        <li><strong>DigitalOcean Block Storage</strong> for persistent volumes</li>
                    </ul>

                    <h2>Achieving 99.9% Uptime</h2>
                    <p>
                        Here's how I maintain high availability:
                    </p>

                    <h3>Health Checks</h3>
                    <div className={styles.codeBlock}>
                        <pre>{`livenessProbe:
  httpGet:
    path: /health
    port: 3000
  initialDelaySeconds: 30
  periodSeconds: 10
  
readinessProbe:
  httpGet:
    path: /ready
    port: 3000
  initialDelaySeconds: 5
  periodSeconds: 5`}</pre>
                    </div>

                    <h3>Rolling Updates</h3>
                    <p>
                        Kubernetes automatically performs rolling updates, ensuring zero downtime during deployments:
                    </p>
                    <div className={styles.codeBlock}>
                        <pre>{`strategy:
  type: RollingUpdate
  rollingUpdate:
    maxUnavailable: 0
    maxSurge: 1`}</pre>
                    </div>

                    <h3>Horizontal Pod Autoscaling</h3>
                    <p>
                        Automatically scale based on CPU usage:
                    </p>
                    <div className={styles.codeBlock}>
                        <pre>{`apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: telegram-bot-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: telegram-bot
  minReplicas: 3
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70`}</pre>
                    </div>

                    <h2>Monitoring & Logging</h2>
                    <p>
                        I use a complete monitoring stack:
                    </p>
                    <ul>
                        <li><strong>Prometheus:</strong> Metrics collection</li>
                        <li><strong>Grafana:</strong> Beautiful dashboards</li>
                        <li><strong>Loki:</strong> Log aggregation</li>
                        <li><strong>AlertManager:</strong> Slack notifications for issues</li>
                    </ul>

                    <h2>Cost Optimization</h2>
                    <p>
                        Running Kubernetes isn't cheap, but here's how I keep costs down:
                    </p>
                    <ul>
                        <li><strong>Cluster Autoscaler:</strong> Scale nodes based on demand</li>
                        <li><strong>Resource limits:</strong> Prevent resource waste</li>
                        <li><strong>Spot instances:</strong> 60% cost savings for non-critical workloads</li>
                        <li><strong>Monthly cost:</strong> ~$150 for the entire infrastructure</li>
                    </ul>

                    <h2>Challenges I Faced</h2>

                    <h3>1. Persistent Storage</h3>
                    <p>
                        Managing stateful applications was tricky. I had to learn about StatefulSets and PersistentVolumeClaims.
                    </p>

                    <h3>2. Networking</h3>
                    <p>
                        Understanding how Pods communicate, DNS resolution, and network policies took time. The abstraction
                        layers can be confusing at first.
                    </p>

                    <h3>3. Debugging</h3>
                    <p>
                        When something goes wrong in production, debugging is harder. I learned to love <code>kubectl logs</code>,
                        <code>kubectl describe</code>, and <code>kubectl exec</code>.
                    </p>

                    <h2>Key Lessons Learned</h2>

                    <div className={styles.highlight}>
                        <h3>Start Small</h3>
                        <p>
                            Don't try to learn everything at once. Deploy a simple app first, then gradually add complexity.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>Use Managed Kubernetes</h3>
                        <p>
                            DigitalOcean, AWS EKS, or GKE handle the control plane for you. Don't manage your own cluster
                            unless you really need to.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>Infrastructure as Code</h3>
                        <p>
                            Use tools like Helm or Kustomize. Never manually edit resources in production.
                        </p>
                    </div>

                    <h2>My Current Workflow</h2>
                    <ol>
                        <li><strong>Development:</strong> Code locally with Docker Compose</li>
                        <li><strong>CI/CD:</strong> GitHub Actions builds and pushes Docker images</li>
                        <li><strong>Staging:</strong> Deploy to staging namespace for testing</li>
                        <li><strong>Production:</strong> Automated deployment after approval</li>
                        <li><strong>Monitoring:</strong> Watch Grafana dashboards for issues</li>
                    </ol>

                    <h2>Resources That Helped Me</h2>
                    <ul>
                        <li><strong>Official Kubernetes Docs:</strong> Best single source of truth</li>
                        <li><strong>Kubernetes the Hard Way:</strong> Understanding internals</li>
                        <li><strong>YouTube tutorials:</strong> TechWorld with Nana</li>
                        <li><strong>Practice:</strong> Breaking things and fixing them</li>
                    </ul>

                    <h2>Final Thoughts</h2>
                    <p>
                        Learning Kubernetes at 15 was challenging but incredibly rewarding. It's not just about the technology -
                        it's about understanding distributed systems, reliability, and scalability.
                    </p>
                    <p>
                        If you're thinking about learning Kubernetes, my advice is: <strong>just start</strong>.
                        Deploy something simple, break it, fix it, and iterate. The learning curve is steep, but the
                        skills you gain are invaluable.
                    </p>
                    <p>
                        Today, my Kubernetes cluster serves thousands of users with 99.9% uptime. It auto-scales during
                        traffic spikes, self-heals when things crash, and deploys new features without downtime.
                    </p>
                    <p>
                        <strong>Was it worth it? Absolutely.</strong>
                    </p>

                    <div className={styles.tags}>
                        <span className={styles.tag}>Kubernetes</span>
                        <span className={styles.tag}>Docker</span>
                        <span className={styles.tag}>DevOps</span>
                        <span className={styles.tag}>Infrastructure</span>
                        <span className={styles.tag}>Production</span>
                    </div>
                </motion.div>
            </motion.article>
        </div>
    );
}
