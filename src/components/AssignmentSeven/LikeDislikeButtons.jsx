import styles from "./LikeDisLikeButtons.module.css";
const LikeDislikeButtons = ({ count, handleLikesDislikesCount }) => {
  return (
    <>
      <button
        className={styles.buttonLikeStyle}
        onClick={() => handleLikesDislikesCount("like")}
      >
        &#128077; Like ({count.like})
      </button>
      <button
        className={styles.buttonDislikeStyle}
        onClick={() => handleLikesDislikesCount("dislike")}
      >
        &#128078; DisLike ({count.dislike})
      </button>
    </>
  );
};
export default LikeDislikeButtons;
