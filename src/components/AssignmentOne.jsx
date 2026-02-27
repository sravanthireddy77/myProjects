export const AssignementOne = () => {
  const product = {
    name: "iPhone 15",
    price: 79999,
    category: "Mobiles",
  };
  const WithJSX = () => {
    return (
      <>
        <h2>{product.name}</h2>
        <p>Category: {product.category}</p>
        <p>Price: {product.price}</p>
      </>
    );
  };

  const WithoutJSX = () => {
    return React.createElement(
      "div",
      null,
      React.createElement("h2", null, product.name),
      React.createElement("p", null, `Category: ${product.category}`),
      React.createElement("p", null, `Price: ${product.price}`)
    );
  };
  return (
    <>
      <h1>With JSX</h1>
      <WithJSX />
      <h1>Without JSX</h1>
      <WithoutJSX />
    </>
  );
};
