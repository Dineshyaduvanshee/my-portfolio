import React, { useState } from "react";

const ChatGPT = () => {
  const [messages, setMessages] = useState([
    { id: 1, sender: "bot", text: "Hello! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage = { id: Date.now(), sender: "user", text: input };
    setMessages([...messages, newMessage]);
    setInput("");

    // Simulate bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: "I'm just a demo! Replace me with real AI logic.",
        },
      ]);
    }, 800);
  };

  return (
    <section className="bg-gray-900 text-white min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-gray-800 rounded-2xl shadow-lg flex flex-col">
        {/* Header */}
        <div className="bg-gray-700 py-4 px-6 rounded-t-2xl border-b border-gray-600">
          <h2 className="text-xl font-semibold">ChatGPT Demo</h2>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[75%] px-4 py-2 rounded-lg text-sm ${
                  msg.sender === "user"
                    ? "bg-yellow-400 text-gray-900"
                    : "bg-gray-700 text-gray-200"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input Field */}
        <form
          onSubmit={handleSend}
          className="flex items-center gap-3 p-4 border-t border-gray-700"
        >
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-gray-700 text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <button
            type="submit"
            className="bg-yellow-400 text-gray-900 px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default ChatGPT;
