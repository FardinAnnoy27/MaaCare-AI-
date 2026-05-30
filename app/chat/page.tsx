"use client";

import { useState } from "react";
import Link from "next/link";

// Define the shape of each chat message
interface ChatMessage {
  role: "user" | "model";
  content: string;
}

export default function ChatPage() {
  // Track all messages, the current input, and loading state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;

    // Add the user's message to the chat immediately
    const userMessage: ChatMessage = { role: "user", content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      // Send the message and full history to the API
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          history: messages,
        }),
      });

      const data = await response.json();
      const botMessage: ChatMessage = {
        role: "model",
        content: data.reply || "Sorry, I could not respond. Please try again.",
      };
      setMessages([...updatedMessages, botMessage]);
    } catch {
      setMessages([
        ...updatedMessages,
        { role: "model", content: "An error occurred. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-2xl mx-auto p-6 flex flex-col h-screen">
      <Link href="/" className="text-pink-600 hover:underline">
        \u2190 Back to Home
      </Link>
      <h1 className="text-3xl font-bold text-purple-700 mt-4">
        \ud83e\udde0 Mental Health Support
      </h1>
      <p className="text-gray-600 mt-2">
        Chat with MaaCare for emotional support and guidance.
      </p>

      {/* Message display area */}
      <div className="flex-1 overflow-y-auto mt-4 space-y-3">
        {messages.length === 0 && (
          <div className="text-center text-gray-400 mt-8">
            <p>Hi! I am MaaCare, your postpartum health companion. \ud83d\udc9c</p>
            <p className="mt-2">How are you feeling today?</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-3 rounded-lg max-w-[80%] ${
              msg.role === "user"
                ? "bg-purple-100 ml-auto text-right"
                : "bg-white shadow"
            }`}
          >
            <p className="text-sm text-gray-700 whitespace-pre-wrap">
              {msg.content}
            </p>
          </div>
        ))}
        {loading && (
          <div className="bg-white shadow p-3 rounded-lg max-w-[80%]">
            <p className="text-sm text-gray-400">MaaCare is typing...</p>
          </div>
        )}
      </div>

      {/* Input form */}
      <form onSubmit={handleSend} className="mt-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-3 border rounded-lg"
          placeholder="Type your message..."
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </main>
  );
}