export default function MessageList({ messages }) {
  return (
    <div className="messages">
      {messages.map((m) => (
        <p key={m.id} className={m.sender === "You" ? "msg you" : "msg"}>
          <b>{m.sender}:</b> {m.text}
        </p>
      ))}
    </div>
  );
}
