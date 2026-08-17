import { Server } from 'socket.io';
import crypto from 'crypto';

const users = new Map();

export default function setupSocket(server) {
  const io = new Server(server, {
    cors: {
        origin: "https://real-time-chat-application-cyan.vercel.app",
        methods: ["GET", "POST"],
    },
});

    io.on('connection', (socket) => {
        console.log(`Socket connected: ${socket.id}`);

        socket.on('user:join', (username) => {
            users.set(socket.id, username);

            socket.broadcast.emit('user:joined', { username, message: `${username} joined the chat` });

            const onlineUsers = Array.from(users.values());
            io.emit('users:update', onlineUsers);
        });

        socket.on('message:send', (data) => {
            const username = users.get(socket.id);
            if (!username) return;

            const messageObj = {
                id: crypto.randomUUID(),
                username,
                message: data.message,
                timestamp: new Date().toISOString()
            };

            io.emit('message:receive', messageObj);
        });

        socket.on('typing:start', () => {
            const username = users.get(socket.id);
            if (username) {
                socket.broadcast.emit('user:typing', { username });
            }
        });

        socket.on('typing:stop', () => {
            const username = users.get(socket.id);
            if (username) {
                socket.broadcast.emit('user:stopped-typing', { username });
            }
        });

        socket.on('disconnect', () => {
            console.log(`Socket disconnected: ${socket.id}`);
            const username = users.get(socket.id);

            if (username) {
                users.delete(socket.id);
                socket.broadcast.emit('user:left', { username, message: `${username} left the chat` });

                const onlineUsers = Array.from(users.values());
                io.emit('users:update', onlineUsers);
            }
        });
    });
}
