import ProductCard from "./ProductCard";

const Products = () => {
  const products = [
    {
      name: "iPhone 5",
      price: 75000,
      isInStock: true,
    },
    {
      name: "Samsung s23",
      price: 65000,
      isInStock: false,
    },
    {
      name: "onePlus 12",
      price: 55000,
      isInStock: true,
    },
  ];
  
  return (
    <div style={{ display: "flex" }}>
      {products.map((product) => (
        <ProductCard key={product.name} details={product}></ProductCard>
      ))}
    </div>
  );
};
export default Products;
