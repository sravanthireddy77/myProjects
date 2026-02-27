import { Route, Routes, useNavigate } from "react-router-dom";
import Cart from "./Cart";
import { useReducer } from "react";


const ProductsDataList = () => {
  
  const products = [
    { id: 1, name: "Laptop", price: "50000" },
    { id: 2, name: "HeadPhones", price: "2000" },
    { id: 3, name: "Keyboard", price: "1500" },
  ];
  const navigate = useNavigate();
  const handleCart = (id, name, price) => {
    navigate(`/cart/id/${id}/name/${name}/price/${price}`);
  };
  return (
    <>
      {/* <Routes>
        <Route path="/cart" element={<Cart />}></Route>
      </Routes> */}
      <h1>Products</h1>

      {products.map((prod) => (
        <div
          key={prod.id}
          style={{
            display: "flex",
            alignItems: "center",
            width: "600px",
            justifyContent: "space-between",
          }}
        >
          <div>
            <span>
              <b>{prod.name}</b> -
            </span>
            <span>{prod.price}</span>
          </div>
          <div>
            <button
              style={{ backgroundColor: "skyblue" }}
              onClick={() => handleCart(prod.id, prod.name, prod.price)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </>
  );
};
export default ProductsDataList;
