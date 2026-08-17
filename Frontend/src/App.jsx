import React, { useState, useEffect } from 'react';
import socket from './services/socket.js';
import JoinScreen from './components/JoinScreen.jsx';
import ChatLayout from './components/ChatLayout.jsx';

export default function App() {
    const [username, setUsername] = useState(null);
    const [isConnected, setIsConnected] = useState(socket.connected);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        setIsConnected(socket.connected);
    const handleConnect = () => setIsConnected(true);
        const handleDisconnect = () => setIsConnected(false);

        socket.on('connect', handleConnect);
        socket.on('disconnect', handleDisconnect);

        return () => {
            socket.off('connect', handleConnect);
            socket.off('disconnect', handleDisconnect);
        };
    }, []);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const handleJoin = (name) => {
        setUsername(name);
        socket.emit('user:join', name);
    };

    return (
        <div className="app-container" style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw' }}>
            {!username ? (
                <JoinScreen onJoin={handleJoin} />
            ) : (
                <ChatLayout
                    username={username}
                    isConnected={isConnected}
                    theme={theme}
                    toggleTheme={toggleTheme}
                />
            )}
        </div>
    );
}
