import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";
import { api } from "../api/api";

interface Message {
  senderId: string;
  receiverId: string;
  content: string;
  createdAt?: string;
}

const ChatScreen: React.FC<{ userId: string }> = ({ userId }) => {
  const { receiverId } = useParams();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const socketRef = useRef<any>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // ✅ Connect socket with JWT token
  useEffect(() => {
    const token = localStorage.getItem("token");

    socketRef.current = io("http://localhost:3000", {
      query: { token },
    });

    socketRef.current.on("connect", () => {
      console.log("✅ Connected to socket:", socketRef.current.id);
    });

    socketRef.current.on("disconnect", () => {
      console.log("❌ Disconnected from socket");
    });

    socketRef.current.on("receive_message", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    socketRef.current.on("message_sent", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socketRef.current.disconnect();
  }, []);

  useEffect(() => {
    if (userId && receiverId) {
      api
        .get(`/chat/messages?senderId=${userId}&receiverId=${receiverId}`)
        .then((res) => {
          console.log("Fetched messages:", res.data);
          setMessages(res.data);
        })
        .catch((err) => console.error("Error fetching messages:", err));
    }
  }, [userId, receiverId]);
  
  const sendMessage = () => {
    if (!input.trim()) return;
    socketRef.current.emit("send_message", {
      receiverId,
      content: input,
    });
    setInput("");
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-blue-600 text-white p-4 text-lg font-semibold">
        Chat
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-2">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-2 rounded-lg w-fit max-w-xs ${
              msg.senderId === userId
                ? "bg-blue-500 text-white ml-auto"
                : "bg-gray-200"
            }`}
          >
            {msg.content}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="flex p-3 border-t bg-white">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded-l-md p-2 focus:outline-none"
          placeholder="Type a message..."
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded-r-md"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatScreen;
