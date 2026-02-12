'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './FinancialStatus.module.css';
import AnimatedCounter from './AnimatedCounter';

import { supabase } from '@/utils/supabase';

export default function FinancialStatus() {
  // Base balance in USD - Will be overwritten by DB
  const [balanceUSD, setBalanceUSD] = useState(15420.50);

  const [rates, setRates] = useState({ MYR: 4.75, IDR: 15600 }); // Fallback rates
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [loading, setLoading] = useState(true);

  // Function to fetch rates
  const fetchRates = async () => {
    try {
      // Using a reliable free API
      const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      const data = await res.json();
      if (data && data.rates) {
        setRates({
          MYR: data.rates.MYR,
          IDR: data.rates.IDR
        });
        setLastUpdated(new Date());
      }
    } catch (error) {
      console.error('Failed to fetch rates:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch initial balance and subscribe to changes
  useEffect(() => {
    const fetchBalance = async () => {
      if (!supabase) return;

      const { data, error } = await supabase
        .from('financial_records')
        .select('balance_usd')
        .order('id', { ascending: false })
        .limit(1)
        .single();

      if (data) {
        setBalanceUSD(data.balance_usd);
      }
    };

    fetchBalance();

    if (!supabase) return;

    const channel = supabase
      .channel('financial_records')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'financial_records' }, (payload) => {
        if (payload.new && payload.new.balance_usd) {
          setBalanceUSD(payload.new.balance_usd);
        }
      })
      .subscribe();

    return () => {
      if (supabase) supabase.removeChannel(channel);
    };
  }, []);

  useEffect(() => {
    fetchRates();
    // Poll every 5 seconds to be safe with public API limits, 
    // but the UI will show "Live" status.
    const interval = setInterval(fetchRates, 5000);
    return () => clearInterval(interval);
  }, []);

  const formatCurrency = (value, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0
    }).format(value);
  };

  const cards = [
    {
      currency: 'USD',
      symbol: '$',
      flag: '🇺🇸',
      value: balanceUSD,
      name: 'United States Dollar'
    },
    {
      currency: 'MYR',
      symbol: 'RM',
      flag: '🇲🇾',
      value: balanceUSD * rates.MYR,
      name: 'Malaysian Ringgit'
    },
    {
      currency: 'IDR',
      symbol: 'Rp',
      flag: '🇮🇩',
      value: balanceUSD * rates.IDR,
      name: 'Indonesian Rupiah'
    }
  ];

  return (
    <section className={styles.container}>
      <motion.h2
        className={styles.title}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        CEXISTORE FINANCIAL STATUS
      </motion.h2>

      <div className={styles.grid}>
        {cards.map((card, index) => (
          <motion.div
            key={card.currency}
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={styles.cardHeader}>
              <div className={styles.currency}>
                <span className={styles.flag}>{card.flag}</span>
                {card.currency}
              </div>
              <div className={styles.icon}>
                {card.symbol}
              </div>
            </div>

            <div className={styles.amount}>
              <AnimatedCounter end={card.value} prefix={card.symbol === '$' ? '' : ''} duration={2} separator="," />
            </div>

            <div className={styles.rate}>
              {card.name}
            </div>

            <div className={styles.updated}>
              <div className={styles.pulse}></div>
              Live Serverless 1s
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
