import { io } from "socket.io-client";

const socket = io("https://real-time-chat-application-cv8t.onrender.com", {
  autoConnect: true,
  reconnection: true,
});

export default socket;