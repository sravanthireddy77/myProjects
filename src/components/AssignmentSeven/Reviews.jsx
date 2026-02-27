import { useState } from "react";
import LikeDislikeButtons from "./LikeDislikeButtons";

const Reviews = () => {
  const [count, setCount] = useState({ like: 0, dislike: 0 });
  const handleLikesDislikesCount = (type) => {
    console.log("calling fun", type);
    setCount((prevCount) => ({
      ...prevCount,
      [type]: prevCount[type] + 1,
    }));
  };
  return (
    <>
      <LikeDislikeButtons
        count={count}
        handleLikesDislikesCount={handleLikesDislikesCount}
      ></LikeDislikeButtons>
    </>
  );
};
export default Reviews;
