import axios from "axios";
import { useEffect, useState } from "react";

const ListOfProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState("");
  const [displayProducts, setDisplayProducts] = useState([]);
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((res) => {
      (setProducts(res.data), setDisplayProducts(res.data));
    });
  }, []);

  useEffect(() => {
    console.log(products);
    setCategories(["all", ...new Set(products.map((p) => p.category))]);
    console.log(categories);
  }, [products]);

  const handleClick = (category) => {
    console.log("handle clicked", category);
    setSelected(category);
    category === "all"
      ? setDisplayProducts(products)
      : setDisplayProducts(
          products.filter((prod) => prod.category === category),
        );
    console.log(displayProducts);
  };

  return (
    <>
      <h3>Category Filter</h3>
      {categories.map((category) => (
        <button
          style={
            selected === category
              ? {
                  backgroundColor: "black",
                  color: "white",
                }
              : undefined
          }
          key={category}
          onClick={() => handleClick(category)}
        >
          {category}
        </button>
      ))}

      {displayProducts.map((product) => (
        <div
          key={product.id}
          style={{ border: "1px solid grey", margin: "10px" }}
        >
          <p>
            <b>{product.title}</b>
          </p>
          <p>Category: {product.category}</p>
          <p>${product.price}</p>
        </div>
      ))}
    </>
  );
};

export default ListOfProducts;
