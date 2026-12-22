import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) {
      setError("Please type a message.");
      return;
    }
    onSend(text.trim());
    setText("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message"
      />
      <button type="submit">Send</button>
      {error && <small role="alert">{error}</small>}
    </form>
  );
}
