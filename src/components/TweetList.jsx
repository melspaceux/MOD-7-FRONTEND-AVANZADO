import Tweet from "./Tweet";

const TweetList = ({ tweets, onLike }) => {
  return (
    <div style={{ borderTop: "1px solid #e1e8ed" }}>
      {tweets.map((tweet) => (
        <Tweet key={tweet.id} tweet={tweet} onLike={onLike} />
      ))}
    </div>
  );
};

export default TweetList;
