import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';

export default function JoinScreen({ onJoin }) {
    const [name, setName] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const trimmed = name.trim();
        if (!trimmed) {
            setError('Username is required');
            return;
        }
        if (trimmed.length < 2) {
            setError('Minimum 2 characters required');
            return;
        }
        if (trimmed.length > 20) {
            setError('Maximum 20 characters allowed');
            return;
        }
        setError('');
        onJoin(trimmed);
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <div style={styles.iconContainer}>
                        <MessageSquare size={32} color="#ffffff" />
                    </div>
                    <h1 style={styles.title}>Novexa Chat</h1>
                    <p style={styles.subtitle}>Real-Time Communication</p>
                </div>

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.inputGroup}>
                        <label htmlFor="username" style={styles.label}>Username</label>
                        <input
                            id="username"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            style={styles.input}
                            autoFocus
                        />
                        {error && <span style={styles.error}>{error}</span>}
                    </div>
                    <button type="submit" style={styles.button}>Join Chat</button>
                </form>
            </div>
        </div>
    );
}

const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        backgroundColor: 'var(--bg-color)',
        padding: '1rem'
    },
    card: {
        backgroundColor: 'var(--bg-secondary)',
        borderRadius: 'var(--radius-lg)',
        padding: '2.5rem 2rem',
        width: '100%',
        maxWidth: '400px',
        boxShadow: 'var(--shadow-md)',
        border: '1px solid var(--border-color)',
        textAlign: 'center'
    },
    header: {
        marginBottom: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    },
    iconContainer: {
        backgroundColor: 'var(--accent-color)',
        borderRadius: '50%',
        width: '64px',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1rem',
        boxShadow: '0 4px 14px 0 rgba(59, 130, 246, 0.39)'
    },
    title: {
        fontSize: '1.75rem',
        fontWeight: '700',
        color: 'var(--text-primary)',
        marginBottom: '0.25rem'
    },
    subtitle: {
        color: 'var(--text-secondary)',
        fontSize: '0.95rem'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: '0.5rem'
    },
    label: {
        fontSize: '0.875rem',
        fontWeight: '500',
        color: 'var(--text-primary)'
    },
    input: {
        width: '100%',
        padding: '0.75rem 1rem',
        borderRadius: 'var(--radius-md)',
        fontSize: '1rem',
        transition: 'border-color 0.2s'
    },
    error: {
        color: '#ef4444',
        fontSize: '0.8rem',
        marginTop: '0.25rem'
    },
    button: {
        backgroundColor: 'var(--accent-color)',
        color: '#ffffff',
        padding: '0.875rem',
        borderRadius: 'var(--radius-md)',
        fontSize: '1rem',
        fontWeight: '600',
        transition: 'background-color 0.2s, transform 0.1s',
        letterSpacing: '0.025em'
    }
};
