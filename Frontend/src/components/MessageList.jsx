import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble.jsx';
import SystemMessage from './SystemMessage.jsx';

export default function MessageList({ messages, currentUsername }) {
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    return (
        <div style={styles.container}>
            {messages.length === 0 ? (
                <div style={styles.emptyState}>
                    <div style={styles.emptyText}>No messages yet. Start the conversation!</div>
                </div>
            ) : (
                <div style={styles.list}>
                    {messages.map((msg, index) => {
                        if (msg.type === 'system') {
                            return <SystemMessage key={index} message={msg.message} />;
                        } else {
                            return (
                                <MessageBubble
                                    key={msg.id || index}
                                    message={msg}
                                    isOwn={msg.username === currentUsername}
                                />
                            );
                        }
                    })}
                    <div ref={scrollRef} />
                </div>
            )}
        </div>
    );
}

const styles = {
    container: {
        flex: 1,
        overflowY: 'auto',
        backgroundColor: 'var(--bg-color)',
        position: 'relative'
    },
    list: {
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column'
    },
    emptyState: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        padding: '2rem'
    },
    emptyText: {
        color: 'var(--text-secondary)',
        backgroundColor: 'var(--bg-secondary)',
        padding: '0.75rem 1.25rem',
        borderRadius: '1.5rem',
        border: '1px solid var(--border-color)',
        fontSize: '0.95rem'
    }
};
