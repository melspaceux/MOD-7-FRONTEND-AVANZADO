const Tweet = ({ tweet, onLike }) => {
  return (
    <div style={{ padding: "15px", borderBottom: "1px solid #e1e8ed" }}>
      <p style={{ margin: "0 0 10px 0" }}>{tweet.text}</p>
      <button onClick={() => onLike(tweet.id)} style={{ background: "none", border: "none", color: "#1da1f2", cursor: "pointer" }}>
        ❤ {tweet.likes}
      </button>
    </div>
  );
};

export default Tweet;
