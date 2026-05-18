import { useState } from "react";

import ChatMessage from "./ChatMessage";

import { sendMessageToAI } from "../api/chatbotApi";

function Chatbot() {

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {

    if (!message.trim()) return;

    const userMessage = {
      sender: "User",
      text: message,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    setLoading(true);

    try {

      const data =
        await sendMessageToAI(message);

      const botMessage = {
        sender: "AI",
        text: data.reply,
      };

      setMessages((prev) => [
        ...prev,
        botMessage,
      ]);

    } catch (error) {

      console.log(error);

      const errorMessage = {
        sender: "AI",
        text: "AI Error",
      };

      setMessages((prev) => [
        ...prev,
        errorMessage,
      ]);
    }

    setMessage("");

    setLoading(false);
  };

  return (
    <div
      style={{
        width: "500px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
      }}
    >
      <h2>AI Candidate Assistant</h2>

      <div
        style={{
          height: "300px",
          overflowY: "auto",
          border: "1px solid #ddd",
          padding: "10px",
          marginBottom: "20px",
        }}
      >
        {messages.map((msg, index) => (
          <ChatMessage
            key={index}
            sender={msg.sender}
            text={msg.text}
          />
        ))}

        {loading && <p>AI is typing...</p>}
      </div>

      <input
        type="text"
        placeholder="Ask AI..."
        value={message}
        onChange={(e) =>
          setMessage(e.target.value)
        }
        style={{
          width: "70%",
          padding: "10px",
          marginRight: "10px",
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Send
      </button>
    </div>
  );
}

export default Chatbot;