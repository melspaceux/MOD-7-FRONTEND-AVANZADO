import { useState, useEffect } from "react";
import TweetList from "../components/TweetList";
import TweetForm from "../components/TweetForm";

const Home = ({ user, logout }) => {
  const [tweets, setTweets] = useState([]);

  useEffect(() => {
    const storedTweets = JSON.parse(localStorage.getItem("tweets")) || [];
    setTweets(storedTweets);
  }, []);

  useEffect(() => {
    localStorage.setItem("tweets", JSON.stringify(tweets));
  }, [tweets]);

  const addTweet = (text) => {
    const newTweet = {
      id: Date.now(),
      text,
      likes: 0,
    };
    setTweets([newTweet, ...tweets]);
  };

  const likeTweet = (id) => {
    setTweets(
      tweets.map((tweet) =>
        tweet.id === id ? { ...tweet, likes: tweet.likes + 1 } : tweet
      )
    );
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", border: "1px solid #e1e8ed", minHeight: "100vh" }}>
      <div style={{ padding: "15px", borderBottom: "1px solid #e1e8ed", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Inicio</h1>
        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontWeight: "bold" }}>{user.username}</span>
            <button onClick={logout} style={{ padding: "5px 10px", background: "#e0245e", color: "white", border: "none", borderRadius: "20px", cursor: "pointer" }}>Salir</button>
          </div>
        ) : (
          <a href="/login" style={{ color: "#1da1f2", textDecoration: "none", fontWeight: "bold" }}>Iniciar Sesión</a>
        )}
      </div>
      {user && <TweetForm onAddTweet={addTweet} />}
      <TweetList tweets={tweets} onLike={likeTweet} />
    </div>
  );
};

export default Home;
