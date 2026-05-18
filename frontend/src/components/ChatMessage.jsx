function ChatMessage({ sender, text }) {

  return (
    <div
      style={{
        marginBottom: "10px",
        padding: "10px",
        borderRadius: "8px",
        backgroundColor:
          sender === "user"
            ? "#d1e7ff"
            : "#f1f1f1",
      }}
    >
      <strong>{sender}: </strong>

      {text}
    </div>
  );
}

export default ChatMessage;