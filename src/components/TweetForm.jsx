import { useState } from "react";

const TweetForm = ({ onAddTweet }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTweet(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "15px" }}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="¿Qué estás pensando?"
        style={{ width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <button type="submit" style={{ padding: "10px 20px", background: "#1da1f2", color: "#fff", border: "none", borderRadius: "20px", cursor: "pointer", fontWeight: "bold" }}>
        Tweet
      </button>
    </form>
  );
};

export default TweetForm;
