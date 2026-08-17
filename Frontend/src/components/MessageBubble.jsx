import React from 'react';

export default function MessageBubble({ message, isOwn }) {
    const formatTime = (isoString) => {
        return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div style={isOwn ? styles.wrapperOwn : styles.wrapperOther}>
            {!isOwn && (
                <div style={styles.senderName}>{message.username}</div>
            )}
            <div style={isOwn ? styles.bubbleOwn : styles.bubbleOther}>
                <div style={styles.messageText}>{message.message}</div>
                <div style={isOwn ? styles.timestampOwn : styles.timestampOther}>
                    {formatTime(message.timestamp)}
                </div>
            </div>
        </div>
    );
}

const styles = {
    wrapperOwn: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        marginBottom: '1rem',
        marginLeft: 'auto',
        maxWidth: '75%'
    },
    wrapperOther: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        marginBottom: '1rem',
        marginRight: 'auto',
        maxWidth: '75%'
    },
    senderName: {
        fontSize: '0.8rem',
        color: 'var(--text-secondary)',
        marginBottom: '0.25rem',
        marginLeft: '0.2rem',
        fontWeight: '500'
    },
    bubbleOwn: {
        backgroundColor: 'var(--bubble-own)',
        color: 'var(--bubble-text-own)',
        padding: '0.75rem 1rem',
        borderRadius: '1.2rem',
        borderBottomRightRadius: '0.2rem',
        boxShadow: 'var(--shadow-sm)'
    },
    bubbleOther: {
        backgroundColor: 'var(--bubble-other)',
        color: 'var(--bubble-text-other)',
        padding: '0.75rem 1rem',
        borderRadius: '1.2rem',
        borderBottomLeftRadius: '0.2rem',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-color)'
    },
    messageText: {
        fontSize: '0.95rem',
        wordBreak: 'break-word',
        lineHeight: '1.4'
    },
    timestampOwn: {
        fontSize: '0.7rem',
        color: 'rgba(255, 255, 255, 0.7)',
        textAlign: 'right',
        marginTop: '0.25rem',
        display: 'block'
    },
    timestampOther: {
        fontSize: '0.7rem',
        color: 'var(--text-secondary)',
        textAlign: 'right',
        marginTop: '0.25rem',
        display: 'block'
    }
};
