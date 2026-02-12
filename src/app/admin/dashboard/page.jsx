'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { supabase } from '@/utils/supabase';

export default function AdminDashboard() {
    const router = useRouter();
    const [balance, setBalance] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const isAdmin = localStorage.getItem('isAdmin');
        if (!isAdmin) {
            router.push('/admin/login');
        }
    }, [router]);

    const updateBalance = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const { error } = await supabase
                .from('financial_records')
                .upsert({ id: 1, balance_usd: parseFloat(balance), updated_at: new Date() })
                .select();

            if (error) throw error;
            setMessage('Balance updated successfully!');
            setBalance('');
        } catch (error) {
            console.error('Error:', error);
            setMessage('Failed to update balance.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            padding: '40px 5%',
            background: 'var(--color-bg)'
        }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '40px'
                }}>
                    <h1 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '2rem',
                        color: 'var(--color-text-main)'
                    }}>Dashboard</h1>
                    <button
                        onClick={() => {
                            localStorage.removeItem('isAdmin');
                            router.push('/admin/login');
                        }}
                        style={{
                            padding: '10px 20px',
                            background: 'none',
                            border: '1px solid var(--color-primary)',
                            color: 'var(--color-primary)',
                            borderRadius: '20px',
                            cursor: 'pointer'
                        }}
                    >
                        Logout
                    </button>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px'
                }}>
                    {/* Balance Update Card */}
                    <div style={{
                        background: 'var(--color-surface)',
                        padding: '30px',
                        borderRadius: '20px',
                        border: '1px solid rgba(0, 105, 148, 0.1)'
                    }}>
                        <h2 style={{
                            fontSize: '1.2rem',
                            marginBottom: '20px',
                            color: 'var(--color-text-main)'
                        }}>Update Balance</h2>

                        <form onSubmit={updateBalance} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                <label style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>USD Balance</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={balance}
                                    onChange={(e) => setBalance(e.target.value)}
                                    placeholder="Enter new amount"
                                    style={{
                                        padding: '12px',
                                        borderRadius: '8px',
                                        border: '1px solid rgba(0, 105, 148, 0.2)',
                                        fontSize: '1rem'
                                    }}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                style={{
                                    padding: '12px',
                                    background: 'var(--color-primary)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    fontWeight: 'bold',
                                    cursor: loading ? 'wait' : 'pointer',
                                    opacity: loading ? 0.7 : 1
                                }}
                            >
                                {loading ? 'Updating...' : 'Update Balance'}
                            </button>
                            {message && <p style={{
                                color: message.includes('Success') ? 'green' : 'red',
                                fontSize: '0.9rem',
                                marginTop: '10px'
                            }}>{message}</p>}
                        </form>
                    </div>

                    {/* Quick Stats or Other Controls could go here */}
                </div>
            </div>
        </div>
    );
}
