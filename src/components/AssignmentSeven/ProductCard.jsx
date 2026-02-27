import "./ProductCard.css";
const ProductCard = ({ details }) => {
  return (
    <div className="cardStyle">
      <h3>{details.name}</h3>
      <div className={details.isInStock ? "available" : "notAvailable"}>
        <p>Price: ${details.price}</p>
        <b>{details.isInStock ? "InStock" : "Out of Stock"}</b>
      </div>
    </div>
  );
};
export default ProductCard;
