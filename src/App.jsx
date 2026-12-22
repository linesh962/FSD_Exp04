import { useState } from "react";
import ChatHeader from "./components/ChatHeader.jsx";
import MessageList from "./components/MessageList.jsx";
import ChatInput from "./components/ChatInput.jsx";

function getReply(text) {
  const t = text.toLowerCase();
  if (t.includes("order")) return "Please share your order ID.";
  if (t.includes("refund")) return "Refunds take 5-7 working days.";
  return "How can I help you?";
}

const makeMessage = (sender, text) => ({ id: crypto.randomUUID(), sender, text });

export default function App() {
  const [messages, setMessages] = useState([]);

  function sendMessage(text) {
    setMessages((prev) => [...prev, makeMessage("You", text)]);
    setTimeout(() => {
      setMessages((prev) => [...prev, makeMessage("Support", getReply(text))]);
    }, 700);
  }

  return (
    <main className="chat">
      <ChatHeader title="Customer Support Chat" />
      <MessageList messages={messages} />
      <ChatInput onSend={sendMessage} />
    </main>
  );
}
