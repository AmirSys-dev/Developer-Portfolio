'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function AdminLogin() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleLogin = (e) => {
        e.preventDefault();
        // Simple hardcoded check for demonstration/MVP
        // In production, this should check against a secure API or database
        if (password === 'admin123') { // Placeholder password
            localStorage.setItem('isAdmin', 'true');
            router.push('/admin/dashboard');
        } else {
            setError('Invalid access code');
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-bg)',
            padding: '20px'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                    background: 'var(--color-surface)',
                    padding: '40px',
                    borderRadius: '24px',
                    border: '1px solid rgba(0, 105, 148, 0.1)',
                    width: '100%',
                    maxWidth: '400px',
                    textAlign: 'center'
                }}
            >
                <h1 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.8rem',
                    color: 'var(--color-primary)',
                    marginBottom: '30px'
                }}>Admin Access</h1>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <input
                        type="password"
                        placeholder="Access Code"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            padding: '15px',
                            borderRadius: '12px',
                            border: '1px solid rgba(0, 105, 148, 0.2)',
                            fontSize: '1rem',
                            fontFamily: 'var(--font-body)',
                            outline: 'none',
                            background: '#fff'
                        }}
                    />
                    {error && <p style={{ color: 'red', fontSize: '0.9rem' }}>{error}</p>}
                    <button
                        type="submit"
                        style={{
                            padding: '15px',
                            borderRadius: '12px',
                            border: 'none',
                            background: 'var(--color-primary)',
                            color: 'white',
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            fontFamily: 'var(--font-body)'
                        }}
                    >
                        Enter
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
