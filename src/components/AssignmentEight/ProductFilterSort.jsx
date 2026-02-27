import { useEffect, useState } from "react";
import axios from "axios";
import "./ProductFilter.css";

const ProductFilterSort = () => {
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
    setShowProducts(products);
    let show = products.filter((product) => product.category === selectedCat);

    if (!isNaN(minPrice) && !isNaN(maxPrice)) {
      show = show.filter(
        (prod) => prod.price > minPrice && prod.price < maxPrice,
      );
    }
    setShowProducts(show);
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

  const handleRatingChange = (popularity) => {
    if (popularity === "HightoLow") {
      const sorted = [...showProducts].sort(
        (prod1, prod2) => prod2.rating.count - prod1.rating.count,
      );
      setShowProducts(sorted);
    }
    if (popularity === "LowtoHigh") {
      const sorted = [...showProducts].sort(
        (prod1, prod2) => prod1.rating.count - prod2.rating.count,
      );
      setShowProducts(sorted);
    }
  };

  return (
    <>
      <h1>Product Filter Sort</h1>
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
        <select onChange={(e) => handleRatingChange(e.target.value)}>
          <option value="Popularity">Poularity</option>

          <option value="LowtoHigh">Low to High</option>
          <option value="HightoLow">High to Low</option>
        </select>
      </div>
      <div className="grid">
        {showProducts.map((product) => (
          <div key={product.id} className="card">
            <p>
              <b>{product.title}</b>
            </p>
            <p>Category: {product.category} </p>
            <p>Price: ${product.price}</p>
            <p>
              Rating: <span>&#x2B50;</span>
              {product.rating.rate}
            </p>
            <p>
              Popularity:
              {product.rating.count}
            </p>
          </div>
        ))}
      </div>
    </>
  );
};
export default ProductFilterSort;
