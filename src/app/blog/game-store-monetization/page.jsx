'use client';
import { motion } from 'framer-motion';
import styles from '../telegram-bot-architecture/article.module.css';

export default function GameStoreMonetization() {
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
                        <span className={styles.category}>Business</span>
                        <span className={styles.date}>Nov 20, 2023</span>
                        <span className={styles.readTime}>15 min read</span>
                    </div>
                    <h1 className={styles.title}>Building a Game Store Platform as a Supplier</h1>
                    <p className={styles.subtitle}>
                        My experience as a game key supplier and building the e-commerce platform from scratch
                    </p>
                </motion.div>

                <motion.div
                    className={styles.content}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <h2>The Idea</h2>
                    <p>
                        It started with a simple observation: my friends were buying game items and account services from sketchy websites.
                        High prices, slow delivery, poor customer service. I thought, "I can do better."
                    </p>
                    <p>
                        That's how <strong>Cexistore</strong> was born - a trusted platform for game items, accounts, and top-up services.
                    </p>

                    <h2>Market Research</h2>
                    <p>
                        Before writing a single line of code, I spent 2 weeks researching:
                    </p>
                    <ul>
                        <li><strong>Competitors:</strong> Analyzed 10+ similar platforms</li>
                        <li><strong>Pricing:</strong> Found the sweet spot between profit and competitiveness</li>
                        <li><strong>Popular games:</strong> PUBG Mobile, Mobile Legends, Free Fire, Genshin Impact</li>
                        <li><strong>Payment methods:</strong> What local users actually use</li>
                    </ul>

                    <h2>The Tech Stack</h2>
                    <p>
                        I chose technologies I could move fast with:
                    </p>
                    <ul>
                        <li><strong>Frontend:</strong> Next.js 13 with App Router</li>
                        <li><strong>Backend:</strong> Next.js API Routes + Node.js</li>
                        <li><strong>Database:</strong> PostgreSQL (Supabase)</li>
                        <li><strong>Payments:</strong> Midtrans (local payment gateway)</li>
                        <li><strong>Storage:</strong> Supabase Storage for product images</li>
                        <li><strong>Hosting:</strong> Vercel for frontend, Railway for backend services</li>
                    </ul>

                    <h2>The MVP (Week 1-2)</h2>
                    <p>
                        I focused on the absolute minimum to start selling:
                    </p>
                    <ol>
                        <li><strong>Product catalog:</strong> Simple grid of game items</li>
                        <li><strong>Shopping cart:</strong> Basic add/remove functionality</li>
                        <li><strong>Checkout:</strong> Form to collect buyer info</li>
                        <li><strong>Payment:</strong> Midtrans integration</li>
                        <li><strong>Admin panel:</strong> Manage products and orders</li>
                    </ol>

                    <h2>First Sale</h2>
                    <p>
                        Day 3 after launch - my first order. A PUBG Mobile UC top-up worth $5.
                        I was so excited I delivered it in 5 minutes. The customer left a 5-star review.
                    </p>
                    <p>
                        <strong>Lesson learned:</strong> Fast delivery = happy customers = more sales.
                    </p>

                    <h2>Scaling Up (Month 1-3)</h2>

                    <h3>Adding More Products</h3>
                    <p>
                        Started with 20 products. Within 3 months:
                    </p>
                    <ul>
                        <li>150+ game items and services</li>
                        <li>10+ popular games supported</li>
                        <li>Account selling system</li>
                        <li>Gift card services</li>
                    </ul>

                    <h3>Payment Integration</h3>
                    <div className={styles.codeBlock}>
                        <pre>{`// Simplified payment flow
const createPayment = async (orderData) => {
  const snap = new MidtransSnap({
    isProduction: process.env.NODE_ENV === 'production',
    serverKey: process.env.MIDTRANS_SERVER_KEY
  });

  const parameter = {
    transaction_details: {
      order_id: orderData.orderId,
      gross_amount: orderData.amount
    },
    customer_details: {
      first_name: orderData.name,
      email: orderData.email,
      phone: orderData.phone
    }
  };

  const transaction = await snap.createTransaction(parameter);
  return transaction.token;
};`}</pre>
                    </div>

                    <h3>Inventory Management</h3>
                    <p>
                        Built a simple but effective inventory system:
                    </p>
                    <ul>
                        <li>Real-time stock tracking</li>
                        <li>Low stock alerts</li>
                        <li>Automated restock reminders</li>
                        <li>Supplier management</li>
                    </ul>

                    <h2>Marketing Strategy</h2>

                    <h3>1. Social Media</h3>
                    <ul>
                        <li><strong>Instagram:</strong> Daily posts showcasing products</li>
                        <li><strong>TikTok:</strong> Short videos of game items</li>
                        <li><strong>WhatsApp:</strong> Direct customer service (super important!)</li>
                    </ul>

                    <h3>2. Telegram Community</h3>
                    <p>
                        Created a Telegram channel with 2,500+ members. Shared:
                    </p>
                    <ul>
                        <li>Flash sales and discounts</li>
                        <li>New product launches</li>
                        <li>Gaming news and tips</li>
                        <li>Customer testimonials</li>
                    </ul>

                    <h3>3. Referral Program</h3>
                    <p>
                        Customers get 5% commission for every referral. This drove 30% of our sales!
                    </p>

                    <h2>Platform Growth</h2>

                    <h3>Transaction Timeline</h3>
                    <ul>
                        <li><strong>Month 1:</strong> 50+ orders</li>
                        <li><strong>Month 2:</strong> 120+ orders</li>
                        <li><strong>Month 3:</strong> 200+ orders</li>
                        <li><strong>Month 6:</strong> 500+ total transactions</li>
                    </ul>

                    <h3>Profit Margins</h3>
                    <ul>
                        <li><strong>Top-up services:</strong> 10-15% margin</li>
                        <li><strong>Game accounts:</strong> 30-40% margin</li>
                        <li><strong>Rare items:</strong> 50%+ margin</li>
                        <li><strong>Average profit margin:</strong> ~25%</li>
                    </ul>

                    <h3>Customer Metrics</h3>
                    <ul>
                        <li><strong>Total customers:</strong> 450+</li>
                        <li><strong>Repeat purchase rate:</strong> 40%</li>
                        <li><strong>Average order value:</strong> $12</li>
                        <li><strong>Customer satisfaction:</strong> 4.8/5 stars</li>
                    </ul>

                    <h2>Biggest Challenges</h2>

                    <h3>1. Fraud & Chargebacks</h3>
                    <p>
                        Lost $300 in the first month due to fraudulent orders. Implemented:
                    </p>
                    <ul>
                        <li>Phone number verification</li>
                        <li>First-time buyer limits</li>
                        <li>Blacklist system for suspicious IDs</li>
                        <li>Manual review for high-value orders</li>
                    </ul>

                    <h3>2. Supplier Issues</h3>
                    <p>
                        Some suppliers were unreliable. Solution:
                    </p>
                    <ul>
                        <li>Multiple suppliers per product</li>
                        <li>Backup stock for popular items</li>
                        <li>Clear supplier performance metrics</li>
                    </ul>

                    <h3>3. Competition</h3>
                    <p>
                        Bigger platforms with more resources. My advantage:
                    </p>
                    <ul>
                        <li><strong>Speed:</strong> Average delivery time 10 minutes vs 2 hours</li>
                        <li><strong>Personal service:</strong> Direct WhatsApp support</li>
                        <li><strong>Competitive pricing:</strong> Lower overhead = better prices</li>
                        <li><strong>Trust:</strong> Built genuine relationships with customers</li>
                    </ul>

                    <h2>Automation & Efficiency</h2>

                    <h3>Order Processing Bot</h3>
                    <p>
                        Built a Telegram bot that:
                    </p>
                    <ul>
                        <li>Receives new orders instantly</li>
                        <li>Forwards to suppliers automatically</li>
                        <li>Tracks delivery status</li>
                        <li>Sends completion confirmation</li>
                    </ul>

                    <div className={styles.codeBlock}>
                        <pre>{`// Auto-process flow
async function processOrder(order) {
  // 1. Validate payment
  const payment = await validatePayment(order.paymentId);
  if (!payment.success) return;

  // 2. Check inventory
  const stock = await checkStock(order.productId);
  if (!stock.available) {
    await notifyCustomer('Out of stock, refund initiated');
    return;
  }

  // 3. Process with supplier
  const delivery = await sendToSupplier({
    product: order.productId,
    userId: order.gameUserId
  });

  // 4. Update customer
  await notifyCustomer(\`Order delivered! ID: \${delivery.id}\`);
  
  // 5. Request review
  setTimeout(() => requestReview(order.customerId), 3600000);
}`}</pre>
                    </div>

                    <h3>Customer Support</h3>
                    <p>
                        Used a custom CRM to:
                    </p>
                    <ul>
                        <li>Track customer conversations</li>
                        <li>Save frequently asked questions</li>
                        <li>Quick reply templates</li>
                        <li>Order history lookup</li>
                    </ul>

                    <h2>Key Lessons</h2>

                    <div className={styles.highlight}>
                        <h3>1. Start Before You're Ready</h3>
                        <p>
                            I launched with just 20 products and a basic design. Perfect is the enemy of done.
                            Launch, get feedback, iterate.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>2. Customer Service is Everything</h3>
                        <p>
                            Fast responses, friendly service, and going the extra mile turned one-time buyers into
                            loyal customers who refer friends.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>3. Trust = Sales</h3>
                        <p>
                            Display testimonials, be transparent about processes, deliver on promises. In e-commerce,
                            trust is your biggest asset.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>4. Automate Repetitive Tasks</h3>
                        <p>
                            Time saved on manual work = time spent growing the business. Invest in automation early.
                        </p>
                    </div>

                    <h2>What I'd Do Differently</h2>
                    <ul>
                        <li><strong>Better fraud prevention from day 1:</strong> Would've saved $300</li>
                        <li><strong>More supplier vetting:</strong> Quality issues cost time and reputation</li>
                        <li><strong>Earlier automation:</strong> Spent too much time on manual tasks</li>
                        <li><strong>Focus on retention:</strong> Getting new customers is 5x harder than keeping existing ones</li>
                    </ul>

                    <h2>Future Plans</h2>
                    <ul>
                        <li><strong>Mobile app:</strong> Flutter app in development</li>
                        <li><strong>More games:</strong> Expanding to 20+ games</li>
                        <li><strong>Crypto payments:</strong> USDT integration coming soon</li>
                        <li><strong>Affiliate program:</strong> Let influencers earn commission</li>
                        <li><strong>API for resellers:</strong> Wholesale platform</li>
                    </ul>

                    <h2>Tools & Resources</h2>
                    <ul>
                        <li><strong>Design:</strong> Figma for mockups, Canva for social media</li>
                        <li><strong>Analytics:</strong> Google Analytics + custom dashboard</li>
                        <li><strong>Payment:</strong> Midtrans (Indonesian payment gateway)</li>
                        <li><strong>Communication:</strong> WhatsApp Business, Telegram</li>
                        <li><strong>Hosting:</strong> Vercel (frontend), Railway (backend)</li>
                    </ul>

                    <h2>Final Thoughts</h2>
                    <p>
                        Building Cexistore taught me more than any tutorial could. Real customers, real transactions, real problems.
                        It's scary launching a business, especially at 15, but the learning is priceless.
                    </p>
                    <p>
                        <strong>As a game key supplier, I learned the entire supply chain.</strong> From sourcing products,
                        building the platform, handling customer service, to managing operations. Built from scratch with pure code.
                    </p>
                    <p>
                        If you're thinking about starting something, <strong>just do it</strong>. You'll learn more by
                        building and shipping than by planning and reading. The best time to start was yesterday.
                        The second best time is now.
                    </p>

                    <div className={styles.tags}>
                        <span className={styles.tag}>E-commerce</span>
                        <span className={styles.tag}>Next.js</span>
                        <span className={styles.tag}>Entrepreneurship</span>
                        <span className={styles.tag}>Business</span>
                        <span className={styles.tag}>Payments</span>
                    </div>
                </motion.div>
            </motion.article>
        </div>
    );
}
