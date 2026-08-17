import React, { useState } from 'react';
import { Send } from 'lucide-react';
import socket from '../services/socket.js';

export default function MessageInput() {
    const [message, setMessage] = useState('');
    let typingTimeout = null;

    const handleTyping = () => {
        socket.emit('typing:start');

        if (typingTimeout) clearTimeout(typingTimeout);

        typingTimeout = setTimeout(() => {
            socket.emit('typing:stop');
        }, 2000);
    };

    const handleChange = (e) => {
        setMessage(e.target.value);
        handleTyping();
    };

    const handleSend = (e) => {
        e.preventDefault();
        const trimmed = message.trim();
        if (!trimmed) return;

        socket.emit('message:send', { message: trimmed });
        setMessage('');
        socket.emit('typing:stop');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend(e);
        }
    };

    return (
        <form style={styles.form} onSubmit={handleSend}>
            <input
                type="text"
                value={message}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                placeholder="Type a message..."
                style={styles.input}
            />
            <button
                type="submit"
                style={message.trim() ? styles.buttonActive : styles.buttonDisabled}
                disabled={!message.trim()}
            >
                <Send size={18} />
            </button>
        </form>
    );
}

const styles = {
    form: {
        display: 'flex',
        gap: '0.75rem',
        padding: '1rem 1.5rem',
        backgroundColor: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-color)',
        alignItems: 'center'
    },
    input: {
        flex: 1,
        padding: '0.85rem 1rem',
        borderRadius: '9999px',
        fontSize: '0.95rem',
        border: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-color)',
        transition: 'border-color 0.2s',
    },
    buttonActive: {
        backgroundColor: 'var(--accent-color)',
        color: '#ffffff',
        width: '42px',
        height: '42px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'transform 0.1s, background-color 0.2s'
    },
    buttonDisabled: {
        backgroundColor: 'var(--border-color)',
        color: 'var(--text-secondary)',
        width: '42px',
        height: '42px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'not-allowed'
    }
};
