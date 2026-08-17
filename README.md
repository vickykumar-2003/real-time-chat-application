# Real-Time Chat Application

## 1. Project Overview
A complete modern multi-user real-time chat application built for Novexa Technologies (Task 9). It supports instant messaging, real-time presence (online users), join/leave notifications, and typing indicators. Note: This application stores users and messages in-memory.

## 2. Features
- Multi-user real-time chat
- Online users list showing currently active users
- Join and leave notifications
- Live typing indicators
- Persistent Theme Toggle (Light/Dark mode)
- Fully responsive design (Desktop, Tablet, Mobile)
- System messages for status updates
- Message timestamps

## 3. Technology Stack
- **Frontend**: React.js, Vite, Socket.IO-Client, CSS
- **Backend**: Node.js, Express.js, Socket.IO
- **External Dataset / Database**: None (In-memory storage)

## 4. Architecture
The application runs on an Express HTTP server with a Socket.IO WebSocket layer attached for real-time bi-directional event-based communication. The client connects to this socket on load and exchanges events instantly.

## 5. Project Structure
```text
real-time-chat-application/
├── Backend/
│   ├── config/socket.js
│   ├── controllers/chatController.js
│   ├── routes/chatRoutes.js
│   ├── package.json
│   └── server.js
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
├── README.md
└── API_DOCUMENTATION.md
```

## 6. Backend Setup
1. `cd Backend`
2. `npm install`
3. `npm run dev` (starts on port 5000)

## 7. Frontend Setup
1. `cd Frontend`
2. `npm install`
3. `npm run dev` (starts on Vite default port)

## 8. Running the Application
Ensure BOTH the frontend and backend servers are running simultaneously. The frontend connects to the backend on `http://localhost:5000`.

## 9. Socket.IO Events
Detailed documentation is stored in `API_DOCUMENTATION.md`.
**Client → Server:** `user:join`, `message:send`, `typing:start`, `typing:stop`
**Server → Client:** `users:update`, `user:joined`, `user:left`, `message:receive`, `user:typing`, `user:stopped-typing`

## 10. Real-Time Communication Flow
1. Client connects via Socket.IO.
2. User enters username and emits `user:join`.
3. Server broadcasts `user:joined` and updates the online user list via `users:update`.
4. Client emits `message:send` when typing a chat message.
5. Server broadcasts `message:receive` with message data and a timestamp.
6. When client disconnects, server broadcasts `user:left`.

## 11. Testing
Launch the backend and frontend. Open multiple browser tabs/windows with different usernames. Check real-time functionality (messaging, presence, typing, etc.).

## 12. Screenshots
(Add application screenshots here)

## 13. Interview Questions
1. **What is Socket.IO?**
   Socket.IO is a JavaScript library that enables real-time, bi-directional, and event-based communication between clients (browsers) and a server.
2. **Difference between WebSockets and HTTP?**
   HTTP is unidirectional (client requests, server responds) and stateless. WebSockets provide a persistent, bi-directional connection allowing either side to push data anytime.
3. **What is real-time communication?**
   Communication that happens instantly with little to no latency, continuously pushing data to the receiver without requiring a manual refresh.
4. **How does Socket.IO work?**
   It establishes a WebSocket connection between the client and server. If WebSockets are unavailable, it can fallback to HTTP long-polling to maintain the live connection.
5. **What are events in Socket.IO?**
   Events are custom named messages (like 'user:join' or 'message:send') emitted with a payload of data. Listeners on the other side wait for these named events and execute callbacks.
6. **How do you broadcast messages to multiple users?**
   Using `socket.broadcast.emit('event', data)`, which sends the event to everyone except the sender, or `io.emit('event', data)` to send to all connected clients including the sender.

## 14. Future Improvements
- Persistent storage using MongoDB or PostgreSQL
- Private direct messaging between users
- Typing indication for particular channels

## 15. Author
Vicky Kumar (Novexa Technologies Task)
