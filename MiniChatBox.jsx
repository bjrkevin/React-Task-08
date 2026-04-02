import { useState } from "react";

export default function MiniChatBox() {
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (trimmed === "") return;

    setMessages([...messages, trimmed]);
    setInputValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="page">
      <h1 className="heading">💬 Mini Chat App</h1>

      <div className="chatContainer">
        <div className="inputRow">
          <input
            className="input"
            type="text"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <button className="button" onClick={handleSend}>
            Send Message
          </button>
        </div>

        <div className="messageList">
          {messages.length === 0 ? (
            <p className="empty">No messages yet. Say something!</p>
          ) : (
            messages.map((msg, index) => (
              <div key={index} className="messageItem">
                {msg}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}