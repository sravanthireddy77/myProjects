import { useEffect, useState } from "react";
import ProductsList from "./ProductsList";
import axios from "axios";
import styles from "./ProductLayout.module.css";

const ProductLayout = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((response) => {
      (setProducts(response.data), console.log(response.data));
    });
  }, []);
  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <div key={product.id} className={styles.item}>
          <ProductsList product={product} />
        </div>
      ))}
    </div>
  );
};
export default ProductLayout;
