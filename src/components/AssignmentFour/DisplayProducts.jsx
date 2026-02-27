import "./DisplayProducts.css";
const DisplayProducts = () => {
  const products = [];
  const productsData = [
    {
      id: 1,
      name: "iPhone 15",
    },
    {
      id: 2,
      name: "Samsung S24",
    },
  ];
  const isLoggedIn = true;
  return (
    <>
      <div
        // style={{
        //   backgroundColor: "#e4e3e3ff",
        //   borderRadius: "8px",
        //   padding: "16px",
        //   margin: "16px",
        //   width: "300px",
        // }}
        className="card"
      >
        {products.length === 0 && <h3>No Products Available</h3>}
      </div>
      <div
        style={{
          backgroundColor: "#e4e3e3ff",
          borderRadius: "8px",
          padding: "16px",
          margin: "16px",
          width: "300px",
        }}
      >
        {productsData.length > 0 ? (
          isLoggedIn ? (
            productsData.map((product) => (
              <h3 key={product.id}>{product.name}</h3>
            ))
          ) : (
            <h3>Please login to view products</h3>
          )
        ) : null}
      </div>
    </>
  );
};
export default DisplayProducts;
