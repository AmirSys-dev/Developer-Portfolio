'use client';
import { motion } from 'framer-motion';
import styles from '../telegram-bot-architecture/article.module.css';

export default function MLTelegram() {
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
                        <span className={styles.category}>AI/ML</span>
                        <span className={styles.date}>Aug 18, 2023</span>
                        <span className={styles.readTime}>13 min read</span>
                    </div>
                    <h1 className={styles.title}>Adding Machine Learning to a Telegram Bot</h1>
                    <p className={styles.subtitle}>
                        Implementing AI-powered auto-responses and sentiment analysis for better user experience
                    </p>
                </motion.div>

                <motion.div
                    className={styles.content}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    <h2>The Problem</h2>
                    <p>
                        My Telegram bot was handling 50,000+ messages daily. Most were repetitive questions, and manual responses
                        weren't scaling. I needed automation, but simple keyword matching wasn't good enough.
                    </p>
                    <p>
                        Enter Machine Learning.
                    </p>

                    <h2>The Goal</h2>
                    <p>
                        Build a system that could:
                    </p>
                    <ul>
                        <li><strong>Understand user intent:</strong> "how do i top up" vs "top up help" = same intent</li>
                        <li><strong>Generate relevant responses:</strong> Not just keyword matching</li>
                        <li><strong>Learn from feedback:</strong> Improve over time</li>
                        <li><strong>Detect sentiment:</strong> Identify angry/frustrated users for priority support</li>
                    </ul>

                    <h2>Choosing the Approach</h2>
                    <p>
                        I evaluated several options:
                    </p>

                    <h3>Option 1: Rule-Based System</h3>
                    <p>
                        <strong>Pros:</strong> Simple, predictable<br />
                        <strong>Cons:</strong> Doesn't scale, can't handle variations
                    </p>

                    <h3>Option 2: Full NLP Pipeline (BERT, GPT)</h3>
                    <p>
                        <strong>Pros:</strong> State-of-the-art accuracy<br />
                        <strong>Cons:</strong> Expensive, slow, overkill for my use case
                    </p>

                    <h3>Option 3: Hybrid Approach (My Choice)</h3>
                    <p>
                        <strong>Intent classification</strong> for understanding + <strong>template responses</strong> for generation +
                        <strong>sentiment analysis</strong> for prioritization
                    </p>

                    <h2>The Architecture</h2>

                    <div className={styles.codeBlock}>
                        <pre>{`User Message
     ↓
Intent Classifier (ML Model)
     ↓
[Order Status | Top Up Help | Account Issue | General Question]
     ↓
Response Generator
     ↓
Sentiment Analyzer
     ↓
[Positive | Neutral | Negative]
     ↓
Response sent + Priority flagged if needed`}</pre>
                    </div>

                    <h2>Part 1: Intent Classification</h2>

                    <h3>Data Collection</h3>
                    <p>
                        I exported 10,000 real user messages and manually labeled them into 12 intent categories:
                    </p>
                    <ul>
                        <li>order_status</li>
                        <li>top_up_help</li>
                        <li>account_issue</li>
                        <li>payment_problem</li>
                        <li>product_question</li>
                        <li>complaint</li>
                        <li>praise</li>
                        <li>general_question</li>
                        <li>etc.</li>
                    </ul>

                    <h3>The Model</h3>
                    <p>
                        Used TensorFlow.js with a simple neural network:
                    </p>

                    <div className={styles.codeBlock}>
                        <pre>{`const tf = require('@tensorflow/tfjs-node');

// Simple text classifier
const model = tf.sequential({
  layers: [
    tf.layers.dense({ inputShape: [maxLength], units: 128, activation: 'relu' }),
    tf.layers.dropout({ rate: 0.5 }),
    tf.layers.dense({ units: 64, activation: 'relu' }),
    tf.layers.dropout({ rate: 0.5 }),
    tf.layers.dense({ units: numClasses, activation: 'softmax' })
  ]
});

model.compile({
  loss: 'categoricalCrossentropy',
  optimizer: tf.train.adam(0.001),
  metrics: ['accuracy']
});`}</pre>
                    </div>

                    <h3>Text Preprocessing</h3>
                    <div className={styles.codeBlock}>
                        <pre>{`function preprocessText(text) {
  // Lowercase
  text = text.toLowerCase();
  
  // Remove special characters
  text = text.replace(/[^a-z0-9\\s]/g, '');
  
  // Tokenize
  const tokens = text.split(' ');
  
  // Remove stop words (Indonesian & English)
  const stopWords = ['adalah', 'yang', 'dan', 'the', 'is', 'a'];
  const filtered = tokens.filter(t => !stopWords.includes(t));
  
  // Convert to vector
  return tokensToVector(filtered);
}`}</pre>
                    </div>

                    <h3>Training Results</h3>
                    <ul>
                        <li><strong>Training set:</strong> 8,000 messages</li>
                        <li><strong>Validation set:</strong> 2,000 messages</li>
                        <li><strong>Accuracy:</strong> 91% (good enough!)</li>
                        <li><strong>Training time:</strong> 2 hours on my laptop</li>
                    </ul>

                    <h2>Part 2: Response Generation</h2>

                    <h3>Template-Based Approach</h3>
                    <p>
                        Instead of generating from scratch, I created template responses for each intent:
                    </p>

                    <div className={styles.codeBlock}>
                        <pre>{`const responses = {
  order_status: [
    "Let me check your order status! Please share your order ID.",
    "I can help you track your order. What's your order number?",
    "To check order status, please provide your order ID (e.g., #12345)"
  ],
  
  top_up_help: [
    "Here's how to top up:\\n1. Select game\\n2. Enter User ID\\n3. Choose amount\\n4. Complete payment",
    "Need help with top-up? Which game are you topping up for?",
    "Top-up is easy! Tell me which game and I'll guide you through it."
  ],
  
  payment_problem: [
    "Sorry you're having payment issues! What error message do you see?",
    "Let's fix your payment problem. Which payment method are you using?",
    "Payment issues? I'm here to help! Can you describe what's happening?"
  ]
};

function generateResponse(intent, context = {}) {
  const templates = responses[intent];
  // Pick random template for variety
  const template = templates[Math.floor(Math.random() * templates.length)];
  
  // Replace placeholders with context
  return template.replace(/{{(\\w+)}}/g, (match, key) => context[key] || '');
}`}</pre>
                    </div>

                    <h2>Part 3: Sentiment Analysis</h2>

                    <h3>Why Sentiment Matters</h3>
                    <p>
                        Angry customers need immediate human attention. The ML model flags negative sentiment messages
                        for priority handling.
                    </p>

                    <h3>Using Pre-trained Model</h3>
                    <p>
                        Leveraged Hugging Face's transformers.js for sentiment analysis:
                    </p>

                    <div className={styles.codeBlock}>
                        <pre>{`const { pipeline } = require('@xenova/transformers');

// Load sentiment analysis pipeline
const sentiment = await pipeline('sentiment-analysis');

async function analyzeSentiment(text) {
  const result = await sentiment(text);
  return {
    label: result[0].label, // POSITIVE, NEGATIVE, NEUTRAL
    score: result[0].score  // Confidence 0-1
  };
}

// Example usage
const message = "This service is terrible! Still waiting 2 hours!";
const analysis = await analyzeSentiment(message);
// { label: 'NEGATIVE', score: 0.97 }`}</pre>
                    </div>

                    <h3>Priority System</h3>
                    <div className={styles.codeBlock}>
                        <pre>{`async function handleMessage(message) {
  // 1. Classify intent
  const intent = await classifyIntent(message.text);
  
  // 2. Analyze sentiment
  const sentiment = await analyzeSentiment(message.text);
  
  // 3. Generate response
  const response = generateResponse(intent);
  
  // 4. Priority routing
  if (sentiment.label === 'NEGATIVE' && sentiment.score > 0.8) {
    // Flag for human support
    await notifySupport({
      userId: message.user.id,
      message: message.text,
      intent: intent,
      urgency: 'HIGH'
    });
    
    response = "I've alerted our support team. They'll help you ASAP!";
  }
  
  return response;
}`}</pre>
                    </div>

                    <h2>Integration with Telegram Bot</h2>

                    <div className={styles.codeBlock}>
                        <pre>{`bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;
  
  // Show typing indicator
  bot.sendChatAction(chatId, 'typing');
  
  try {
    // ML-powered response
    const response = await handleMessage({
      text: text,
      user: msg.from
    });
    
    bot.sendMessage(chatId, response);
    
    // Log for training data
    await logInteraction({
      input: text,
      output: response,
      timestamp: Date.now()
    });
  } catch (error) {
    // Fallback to human
    bot.sendMessage(chatId, "Let me connect you with our support team!");
    await notifySupport({ userId: chatId, message: text });
  }
});`}</pre>
                    </div>

                    <h2>Continuous Learning</h2>

                    <h3>Feedback Loop</h3>
                    <p>
                        Added inline buttons for users to rate responses:
                    </p>

                    <div className={styles.codeBlock}>
                        <pre>{`bot.sendMessage(chatId, response, {
  reply_markup: {
    inline_keyboard: [[
      { text: '👍 Helpful', callback_data: 'feedback_positive' },
      { text: '👎 Not helpful', callback_data: 'feedback_negative' }
    ]]
  }
});

bot.on('callback_query', async (query) => {
  if (query.data.startsWith('feedback_')) {
    const isPositive = query.data === 'feedback_positive';
    
    // Store feedback for retraining
    await storeFeedback({
      messageId: query.message.message_id,
      feedback: isPositive,
      timestamp: Date.now()
    });
    
    bot.answerCallbackQuery(query.id, {
      text: isPositive ? 'Thanks!' : 'Sorry, connecting to human support...'
    });
  }
});`}</pre>
                    </div>

                    <h3>Monthly Retraining</h3>
                    <p>
                        Every month, I:
                    </p>
                    <ol>
                        <li>Export messages with negative feedback</li>
                        <li>Manually review and re-label</li>
                        <li>Add to training dataset</li>
                        <li>Retrain the model</li>
                        <li>Deploy new version</li>
                    </ol>

                    <h2>Results & Impact</h2>

                    <h3>Metrics Before ML</h3>
                    <ul>
                        <li><strong>Average response time:</strong> 15 minutes</li>
                        <li><strong>Support tickets:</strong> 200/day</li>
                        <li><strong>Resolution rate:</strong> 60%</li>
                        <li><strong>Customer satisfaction:</strong> 3.5/5</li>
                    </ul>

                    <h3>Metrics After ML</h3>
                    <ul>
                        <li><strong>Average response time:</strong> 30 seconds (instant automation)</li>
                        <li><strong>Support tickets:</strong> 50/day (75% reduction)</li>
                        <li><strong>Resolution rate:</strong> 85%</li>
                        <li><strong>Customer satisfaction:</strong> 4.6/5</li>
                    </ul>

                    <h3>Real Numbers</h3>
                    <ul>
                        <li>60% of queries handled automatically</li>
                        <li>40% escalated to humans (complex issues)</li>
                        <li>3 hours/day saved in support time</li>
                        <li>91% intent classification accuracy</li>
                        <li>87% positive feedback on auto-responses</li>
                    </ul>

                    <h2>Challenges & Solutions</h2>

                    <h3>Challenge 1: Language Mixing</h3>
                    <p>
                        Users mix Indonesian and English: "How to top up akun saya?"
                    </p>
                    <p>
                        <strong>Solution:</strong> Trained model on bilingual dataset, added code-switching detection
                    </p>

                    <h3>Challenge 2: Slang & Typos</h3>
                    <p>
                        "topup gmn bang" (informal Indonesian: "how to top up, bro")
                    </p>
                    <p>
                        <strong>Solution:</strong> Built slang dictionary, fuzzy matching for common typos
                    </p>

                    <h3>Challenge 3: Model Size</h3>
                    <p>
                        TensorFlow model was 50MB, slow cold starts
                    </p>
                    <p>
                        <strong>Solution:</strong> Quantization reduced to 12MB, deployed on dedicated server with warm cache
                    </p>

                    <h2>Cost Analysis</h2>
                    <ul>
                        <li><strong>Development:</strong> 2 weeks</li>
                        <li><strong>Infrastructure:</strong> $20/month (dedicated ML server)</li>
                        <li><strong>Training data labeling:</strong> 40 hours (did it myself)</li>
                        <li><strong>API costs:</strong> $0 (self-hosted models)</li>
                        <li><strong>ROI:</strong> Saved 3 hours/day = $450/month in support costs</li>
                    </ul>

                    <h2>Lessons Learned</h2>

                    <div className={styles.highlight}>
                        <h3>Start Simple</h3>
                        <p>
                            I almost started with GPT-3 API. Would've been expensive and unnecessary. Simple models work great
                            for specific tasks.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>Data Quality &gt; Model Complexity</h3>
                        <p>
                            Spent more time on data labeling than model architecture. Clean, well-labeled data beats fancy
                            models every time.
                        </p>
                    </div>

                    <div className={styles.highlight}>
                        <h3>Always Have Fallback</h3>
                        <p>
                            ML fails. Have a plan B. Mine: if confidence &lt; 70%, escalate to human.
                        </p>
                    </div>

                    <h2>Future Improvements</h2>
                    <ul>
                        <li><strong>Multi-turn conversations:</strong> Context-aware responses</li>
                        <li><strong>Voice message support:</strong> Speech-to-text integration</li>
                        <li><strong>Personalization:</strong> Learn individual user preferences</li>
                        <li><strong>Proactive support:</strong> Predict issues before users complain</li>
                    </ul>

                    <h2>Tools & Libraries</h2>
                    <ul>
                        <li><strong>TensorFlow.js:</strong> Training & inference in Node.js</li>
                        <li><strong>Transformers.js:</strong> Pre-trained sentiment models</li>
                        <li><strong>Natural:</strong> NLP utilities for Node.js</li>
                        <li><strong>node-telegram-bot-api:</strong> Telegram integration</li>
                    </ul>

                    <h2>Final Thoughts</h2>
                    <p>
                        You don't need a PhD to use ML. You don't need a massive dataset. Start with a specific problem,
                        collect some data, try simple models first.
                    </p>
                    <p>
                        My bot went from dumb keyword matching to actually understanding users. It's not perfect, but
                        it handles 60% of queries automatically and customers are happier.
                    </p>
                    <p>
                        <strong>ML isn't magic. It's just math and data. And you can absolutely do it.</strong>
                    </p>

                    <div className={styles.tags}>
                        <span className={styles.tag}>Machine Learning</span>
                        <span className={styles.tag}>Python</span>
                        <span className={styles.tag}>NLP</span>
                        <span className={styles.tag}>TensorFlow</span>
                        <span className={styles.tag}>Automation</span>
                    </div>
                </motion.div>
            </motion.article>
        </div>
    );
}
