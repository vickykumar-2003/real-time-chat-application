import React from 'react';
import { MessageSquare, Sun, Moon, Wifi, WifiOff } from 'lucide-react';

export default function Navbar({ isConnected, theme, toggleTheme }) {
    return (
        <nav style={styles.navbar}>
            <div style={styles.logoSection}>
                <div style={styles.iconWrapper}>
                    <MessageSquare size={20} color="#ffffff" />
                </div>
                <span style={styles.brandName}>Novexa Chat</span>
            </div>

            <div style={styles.rightSection}>
                <div style={styles.statusBadge(isConnected)}>
                    {isConnected ? <Wifi size={14} /> : <WifiOff size={14} />}
                    <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
                </div>

                <button onClick={toggleTheme} style={styles.themeToggle} title="Toggle Theme">
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>
            </div>
        </nav>
    );
}

const styles = {
    navbar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 1.5rem',
        backgroundColor: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-color)',
        height: '64px'
    },
    logoSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem'
    },
    iconWrapper: {
        backgroundColor: 'var(--accent-color)',
        borderRadius: '8px',
        padding: '0.4rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    brandName: {
        fontSize: '1.25rem',
        fontWeight: '700',
        color: 'var(--text-primary)'
    },
    rightSection: {
        display: 'flex',
        alignItems: 'center',
        gap: '1rem'
    },
    statusBadge: (isConnected) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '0.375rem',
        fontSize: '0.85rem',
        fontWeight: '500',
        color: isConnected ? '#10b981' : '#ef4444',
        backgroundColor: isConnected ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
        padding: '0.35rem 0.75rem',
        borderRadius: '9999px'
    }),
    themeToggle: {
        color: 'var(--text-secondary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.5rem',
        borderRadius: '50%',
        transition: 'background-color 0.2s',
    }
};
