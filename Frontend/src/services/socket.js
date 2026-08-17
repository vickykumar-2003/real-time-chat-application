import { io } from "socket.io-client";

// Connect to backend server on port 5000
const socket = io("http://localhost:5000", {
    autoConnect: true,
    reconnection: true
});

export default socket;
