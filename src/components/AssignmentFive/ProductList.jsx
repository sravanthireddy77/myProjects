import ProductListStyles from "./ProductList.module.css";
const ProductList = () => {
  const products = [
    {
      name: "Laptop",
      price: 500,
      isInStock: true,
    },
    {
      name: "Phone",
      price: 300,
      isInStock: false,
    },
    {
      name: "Headphones",
      price: 50,
      isInStock: true,
    },
  ];
  return (
    <div style={{ display: "flex" }}>
      {products.map((product) => {
        return (
          <div
            key={product.name}
            className={
              product.isInStock
                ? ProductListStyles.cardStyle
                : `${ProductListStyles.cardStyle} ${ProductListStyles.cardStyleOutOfStock}`
            }
          >
            <h4>{product.name}</h4>
            <p>${product.price}</p>
            <p className={ProductListStyles.outOfStockText}>
              {!product.isInStock && "Out of Stock"}
            </p>
          </div>
        );
      })}
    </div>
  );
};
export default ProductList;
