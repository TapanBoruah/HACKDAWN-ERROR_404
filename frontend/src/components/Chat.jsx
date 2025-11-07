import React, { useState, useEffect, useRef } from "react";
import {io} from "socket.io-client";

const socket = io("http://localhost:5000", { transports: ["websocket"] });

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.on("bot_message", (msg) => {
      setMessages((prev) => [...prev, { from: "bot", text: msg.text }]);
    });
    socket.on("bot_typing", (data) => setTyping(data.status));

    return () => {
      socket.off("bot_message");
      socket.off("bot_typing");
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = () => {
    if (!input) return;
    setMessages((prev) => [...prev, { from: "user", text: input }]);
    socket.emit("user_message", { text: input, locale: "en" });
    setInput("");
  };

  return (
    <>
      <div
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          width: 60,
          height: 60,
          borderRadius: "50%",
          backgroundColor: "#1e40af",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 1000,
          fontSize: 30,
        }}
      >
        💬
      </div>

      <div
        style={{
          position: "fixed",
          bottom: 0,
          right: open ? 0 : "-350px",
          width: 350,
          height: "500px",
          backgroundColor: "#f1f1f1",
          boxShadow: "-2px 0 10px rgba(0,0,0,0.2)",
          transition: "right 0.3s ease-in-out",
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
        }}
      >
     
        <div
          style={{
            padding: "10px",
            backgroundColor: "#1e40af",
            color: "white",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>Travel Bot</span>
          <button
            onClick={() => setOpen(false)}
            style={{
              background: "transparent",
              border: "none",
              color: "white",
              fontSize: 20,
              cursor: "pointer",
            }}
          >
            ✖
          </button>
        </div>

        <div
          style={{
            flex: 1,
            padding: 10,
            overflowY: "auto",
            backgroundColor: "#fff",
          }}
        >
          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                textAlign: m.from === "user" ? "right" : "left",
                margin: "5px 0",
              }}
            >
              <b>{m.from === "user" ? "You:" : "Bot:"}</b> {m.text}
            </div>
          ))}
          {typing && <div style={{ fontStyle: "italic" }}>Bot is typing...</div>}
          <div ref={messagesEndRef} />
        </div>

        <div style={{ display: "flex", borderTop: "1px solid #ccc" }}>
          <input
            style={{ flex: 1, padding: 10, border: "none" }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Ask about Northeast India..."
          />
          <button
            onClick={sendMessage}
            style={{ padding: "0 15px", backgroundColor: "#1e40af", color: "white", border: "none" }}
          >
            Send
          </button>
        </div>
      </div>
    </>
  );
}
