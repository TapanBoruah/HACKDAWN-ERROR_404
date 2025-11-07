import express from "express";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import fetch from 'node-fetch';
import {connectDB} from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js"

dotenv.config();
connectDB();

const app = express();
app.use(cors({
  origin: "http://localhost:5173",  
  credentials: true,                 
}));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);


app.get("/", (req, res) => res.send("✅ API is running..."));


const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin:"http://localhost:5173", 
    methods: ["GET", "POST"]
  },
  transports: ["websocket", "polling"],
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("user_message", async ({ text, locale }) => {
    socket.emit("bot_typing", { status: true });

    const prompt = `
      You are a friendly travel assistant for Northeast India.
      Locale: ${locale}
      User: ${text}
      Respond concisely, include suggested places, best time to visit, and safety tips.
    `;

    try {
      const response = await fetch(process.env.LLM_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.LLM_KEY}`
        },
        body: JSON.stringify({
          prompt,
          max_tokens: 400
        })
      });

      const aiResp = await response.json();
      const botText = aiResp.text || aiResp.choices?.[0]?.message?.content || "Sorry, I didn't get that.";

      socket.emit("bot_message", { text: botText });
    } catch (error) {
      console.error("Chatbot error:", error);
      socket.emit("bot_message", { text: "Sorry, something went wrong. Try again." });
    } finally {
      socket.emit("bot_typing", { status: false });
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});


const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

