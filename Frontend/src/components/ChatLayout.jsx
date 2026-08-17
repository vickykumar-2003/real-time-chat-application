import React, { useState, useEffect } from 'react';
import Navbar from './Navbar.jsx';
import ChatHeader from './ChatHeader.jsx';
import OnlineUsers from './OnlineUsers.jsx';
import MessageList from './MessageList.jsx';
import MessageInput from './MessageInput.jsx';
import TypingIndicator from './TypingIndicator.jsx';
import socket from '../services/socket.js';

export default function ChatLayout({ username, isConnected, theme, toggleTheme }) {
    const [messages, setMessages] = useState([]);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [typingUsers, setTypingUsers] = useState([]);
    const [showSidebar, setShowSidebar] = useState(false);

    useEffect(() => {
        const handleUsersUpdate = (users) => setOnlineUsers(users);

        const handleUserJoined = (data) => {
            setMessages(prev => [...prev, { type: 'system', message: data.message }]);
        };

        const handleUserLeft = (data) => {
            setMessages(prev => [...prev, { type: 'system', message: data.message }]);
        };

        const handleReceiveMessage = (msg) => {
            setMessages(prev => [...prev, msg]);
        };

        const handleUserTyping = (data) => {
            setTypingUsers(prev => {
                if (!prev.includes(data.username)) return [...prev, data.username];
                return prev;
            });
        };

        const handleUserStoppedTyping = (data) => {
            setTypingUsers(prev => prev.filter(u => u !== data.username));
        };

        socket.on('users:update', handleUsersUpdate);
        socket.on('user:joined', handleUserJoined);
        socket.on('user:left', handleUserLeft);
        socket.on('message:receive', handleReceiveMessage);
        socket.on('user:typing', handleUserTyping);
        socket.on('user:stopped-typing', handleUserStoppedTyping);

        return () => {
            socket.off('users:update', handleUsersUpdate);
            socket.off('user:joined', handleUserJoined);
            socket.off('user:left', handleUserLeft);
            socket.off('message:receive', handleReceiveMessage);
            socket.off('user:typing', handleUserTyping);
            socket.off('user:stopped-typing', handleUserStoppedTyping);
        };
    }, []);

    return (
        <div style={styles.layout}>
            <Navbar isConnected={isConnected} theme={theme} toggleTheme={toggleTheme} />

            <div style={styles.mainContent}>
                <div className={`sidebar ${showSidebar ? 'show' : ''}`} style={styles.sidebar}>
                    <OnlineUsers users={onlineUsers} currentUsername={username} />
                </div>

                {showSidebar && (
                    <div className="overlay" onClick={() => setShowSidebar(false)} style={styles.overlay}></div>
                )}

                <div style={styles.chatArea}>
                    <ChatHeader
                        onlineCount={onlineUsers.length}
                        toggleSidebar={() => setShowSidebar(!showSidebar)}
                        showSidebar={showSidebar}
                    />

                    <MessageList messages={messages} currentUsername={username} />

                    <div style={styles.indicatorWrapper}>
                        <TypingIndicator typingUsers={typingUsers} />
                    </div>

                    <MessageInput />
                </div>
            </div>

            <style>{`
        .sidebar {
          display: flex;
          flex-shrink: 0;
          transition: transform 0.3s ease;
          z-index: 20;
          background: var(--bg-secondary);
        }
        .overlay {
          display: none;
        }
        @media (max-width: 768px) {
          .sidebar {
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            transform: translateX(-100%);
            box-shadow: 4px 0 15px rgba(0,0,0,0.2);
          }
          .sidebar.show {
            transform: translateX(0);
          }
          .overlay {
            display: block;
            position: absolute;
            inset: 0;
            background: rgba(0,0,0,0.5);
            z-index: 10;
          }
        }
      `}</style>
        </div>
    );
}

const styles = {
    layout: {
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        width: '100%'
    },
    mainContent: {
        display: 'flex',
        flex: 1,
        overflow: 'hidden',
        position: 'relative'
    },
    sidebar: {
        height: '100%'
    },
    chatArea: {
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        minWidth: 0,
        backgroundColor: 'var(--bg-color)'
    },
    indicatorWrapper: {
        minHeight: '32px',
        backgroundColor: 'var(--bg-color)',
        display: 'flex',
        alignItems: 'flex-end'
    }
};
