import axios from "axios";
import { useEffect, useState } from "react";
import "./ProductFilter.css";

const ProductFilter = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState();
  const [showProducts, setShowProducts] = useState([]);
  const [minPrice, setMinPrice] = useState();
  const [maxPrice, setMaxPrice] = useState();
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((res) => {
      (setProducts(res.data),
        setCategories([...new Set(res.data.map((p) => p.category))]));
    });
  }, []);
  useEffect(() => {
    let show = products.filter((product) => product.category === selectedCat);
    // setShowProducts(show);

    if (!isNaN(minPrice) && !isNaN(maxPrice)) {
      show = show.filter(
        (prod) => prod.price > minPrice && prod.price < maxPrice,
      );
      console.log(show, "if");
    }

    setShowProducts(show);
    console.log(show);
  }, [selectedCat, minPrice, maxPrice]);

  const handleChange = (category) => {
    setSelectedCat(category);
    setShowProducts(
      products.filter((product) => {
        return product.category === category;
      }),
    );
  };

  const handleMinInputChange = (e) => {
    setMinPrice(Number(e.target.value));
  };

  const handleMaxInputChange = (e) => {
    setMaxPrice(Number(e.target.value));
  };

  return (
    <>
      <h1>Product Filter</h1>
      <div>
        <select onChange={(e) => handleChange(e.target.value)}>
          <option value="plaese select">Please Select</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Min Price"
          onChange={handleMinInputChange}
        />
        <input
          type="text"
          placeholder="Max Price"
          onChange={handleMaxInputChange}
        />
      </div>
      <div className="grid">
        {showProducts.map((product) => (
          <div key={product.id} className="card">
            <p>
              <b>{product.title}</b>
            </p>
            <p>Category: {product.category} </p>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </>
  );
};
export default ProductFilter;
