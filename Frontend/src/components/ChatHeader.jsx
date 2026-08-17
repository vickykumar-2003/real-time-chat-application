import React from 'react';
import { Hash, Menu, X } from 'lucide-react';

export default function ChatHeader({ onlineCount, toggleSidebar, showSidebar }) {
    return (
        <div style={styles.header}>
            <div style={styles.leftInfo}>
                <button className="mobile-toggle" onClick={toggleSidebar} style={styles.toggleBtn}>
                    {showSidebar ? <X size={20} /> : <Menu size={20} />}
                </button>
                <Hash size={20} color="var(--text-secondary)" />
                <h2 style={styles.title}>General Chat</h2>
            </div>
            <div style={styles.rightInfo}>
                <span style={styles.onlineText}>
                    <span style={styles.dot}></span>
                    {onlineCount} user{onlineCount !== 1 && 's'} online
                </span>
            </div>
            <style>{`
        .mobile-toggle {
          display: none;
          color: var(--text-primary);
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.25rem;
        }
        @media (max-width: 768px) {
          .mobile-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }
      `}</style>
        </div>
    );
}

const styles = {
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 1.5rem',
        backgroundColor: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-color)',
        height: '64px'
    },
    leftInfo: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
    },
    title: {
        fontSize: '1.1rem',
        fontWeight: '600',
        color: 'var(--text-primary)',
        margin: 0
    },
    rightInfo: {
        display: 'flex',
        alignItems: 'center'
    },
    onlineText: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
        fontSize: '0.85rem',
        color: 'var(--text-secondary)',
        fontWeight: '500'
    },
    dot: {
        width: '8px',
        height: '8px',
        backgroundColor: '#10b981',
        borderRadius: '50%',
        display: 'inline-block'
    },
    toggleBtn: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: '0.5rem'
    }
};
