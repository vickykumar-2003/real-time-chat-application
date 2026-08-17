import React from 'react';

export default function SystemMessage({ message }) {
    return (
        <div style={styles.container}>
            <span style={styles.text}>--- {message} ---</span>
        </div>
    );
}

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        margin: '1rem 0'
    },
    text: {
        backgroundColor: 'var(--system-msg-bg)',
        color: 'var(--text-secondary)',
        padding: '0.4rem 1rem',
        borderRadius: '9999px',
        fontSize: '0.8rem',
        fontWeight: '500'
    }
};
