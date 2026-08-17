import React from 'react';
import { Users } from 'lucide-react';

export default function OnlineUsers({ users, currentUsername }) {
    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <Users size={18} />
                <h3 style={styles.title}>Online Users ({users.length})</h3>
            </div>

            <ul style={styles.list}>
                {users.map((user, idx) => (
                    <li key={idx} style={styles.listItem}>
                        <div style={styles.avatar}>
                            {user.charAt(0).toUpperCase()}
                            {user === currentUsername && <div style={styles.activeDot} />}
                        </div>
                        <span style={user === currentUsername ? styles.currentUser : styles.userName}>
                            {user} {user === currentUsername && '(You)'}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

const styles = {
    container: {
        width: '260px',
        backgroundColor: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflowY: 'auto'
    },
    header: {
        padding: '1.25rem',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        color: 'var(--text-primary)'
    },
    title: {
        fontSize: '0.95rem',
        fontWeight: '600',
        margin: 0
    },
    list: {
        listStyle: 'none',
        padding: '1rem'
    },
    listItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.5rem 0',
        marginBottom: '0.5rem'
    },
    avatar: {
        width: '36px',
        height: '36px',
        borderRadius: '50%',
        backgroundColor: 'var(--accent-color)',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: '600',
        fontSize: '0.9rem',
        position: 'relative'
    },
    activeDot: {
        position: 'absolute',
        bottom: '0',
        right: '0',
        width: '10px',
        height: '10px',
        backgroundColor: '#10b981',
        border: '2px solid var(--bg-secondary)',
        borderRadius: '50%'
    },
    userName: {
        color: 'var(--text-primary)',
        fontSize: '0.95rem',
        fontWeight: '500'
    },
    currentUser: {
        color: 'var(--accent-color)',
        fontSize: '0.95rem',
        fontWeight: '600'
    }
};
