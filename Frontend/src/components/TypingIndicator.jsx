import React from 'react';

export default function TypingIndicator({ typingUsers }) {
    if (!typingUsers || typingUsers.length === 0) return null;

    const getText = () => {
        if (typingUsers.length === 1) {
            return `${typingUsers[0]} is typing...`;
        }
        if (typingUsers.length === 2) {
            return `${typingUsers[0]} and ${typingUsers[1]} are typing...`;
        }
        return 'Several people are typing...';
    };

    return (
        <div style={styles.container}>
            <span style={styles.text}>{getText()}</span>
            <div style={styles.dots}>
                <div className="typing-dot" style={{ ...styles.dot, animationDelay: '0ms' }}></div>
                <div className="typing-dot" style={{ ...styles.dot, animationDelay: '150ms' }}></div>
                <div className="typing-dot" style={{ ...styles.dot, animationDelay: '300ms' }}></div>
            </div>
            <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-4px); }
        }
        .typing-dot {
          animation: bounce 1.4s infinite ease-in-out both;
        }
      `}</style>
        </div>
    );
}

const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        padding: '0.5rem 1.5rem',
        color: 'var(--text-secondary)',
        fontStyle: 'italic',
        fontSize: '0.85rem'
    },
    text: {
        fontWeight: '500'
    },
    dots: {
        display: 'flex',
        gap: '3px',
        alignItems: 'center',
        paddingTop: '2px'
    },
    dot: {
        width: '4px',
        height: '4px',
        backgroundColor: 'var(--text-secondary)',
        borderRadius: '50%'
    }
};
