import { useNavigate } from "react-router-dom";

const Products = () => {
  const products = [
    { id: 1, name: "item1", price: "100" },
    { id: 2, name: "item2", price: "200" },
    { id: 3, name: "item3", price: "300" },
  ];
  const navigate = useNavigate();
  const handleClick = (id, name) => {
    navigate(`/productDetails/productId/${id}/productName/${name}`, {
      state: { id, name },
    });
  };
  return (
    <>
      {products.map((prod) => (
        <div
          key={prod.id}
          style={{
            display: "flex",
            alignItems: "center",
            listStyleType: "none",
          }}
        >
          <li>{prod.name}</li>
          <button onClick={() => handleClick(prod.id, prod.name)}>
            View More Details
          </button>
        </div>
      ))}
    </>
  );
};
export default Products;
