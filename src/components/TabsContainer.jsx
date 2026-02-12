'use client';
import { motion } from 'framer-motion';
import styles from './TabsContainer.module.css';
import { useState } from 'react';

export default function TabsContainer({ tabs }) {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <div className={styles.container}>
            <div className={styles.tabList}>
                {tabs.map((tab, i) => (
                    <motion.button
                        key={i}
                        className={`${styles.tab} ${activeTab === i ? styles.active : ''}`}
                        onClick={() => setActiveTab(i)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        {tab.label}
                    </motion.button>
                ))}
            </div>
            <motion.div
                className={styles.content}
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                {tabs[activeTab]?.content}
            </motion.div>
        </div>
    );
}
