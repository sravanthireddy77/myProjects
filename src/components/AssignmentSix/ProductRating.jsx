import { useState } from "react";

const ProductRating = () => {
  const [rating, setRating] = useState(0);
  const handleIconClick = (rating) => {
    setRating(rating);
  };
  return (
    <>
      <h1>Product Rating</h1>
      <div>
        {[...Array(5)].map((img, index) => (
          <img
            key={index}
            style={{
              marginRight: "5px",
              width: "25px",
              height: "25px",
              objectFit: "contain",
            }}
            src={index + 1 <= rating ? "star-filled.webp" : "star-plain.webp"}
            alt="icon"
            onClick={() => handleIconClick(index + 1)}
          />
        ))}
      </div>
      <p>{rating > 0 && `Selected Rating: ${rating}/5`}</p>
    </>
  );
};
export default ProductRating;
