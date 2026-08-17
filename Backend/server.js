import express from "express";
import http from "http";
import cors from "cors";
import chatRoutes from "./routes/chatRoutes.js";
import setupSocket from "./config/socket.js";

const app = express();
const server = http.createServer(app);

app.use(cors({
  origin: "https://real-time-chat-application-cyan.vercel.app",
  methods: ["GET", "POST"],
}));

app.use(express.json());

// Health check and chat info routes
app.use("/api", chatRoutes);

// Socket.IO
setupSocket(server);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});