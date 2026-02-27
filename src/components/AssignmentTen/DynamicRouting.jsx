import { Route, Routes, useNavigate } from "react-router-dom";
import ProductDetails from "./ProductDetails";
import Products from "./Products";
import NotFound from "./NotFound";

const DynamicRouting = () => {
  return (
    <>
      <h1>Dynamic routing</h1>
      <Routes>
        <Route path="/" element={<Products />}></Route>
        <Route
          path="/productDetails/productId/:id/productName/:name"
          element={<ProductDetails />}
        ></Route>
        <Route path="*" element={<NotFound />}></Route>
      </Routes>
    </>
  );
};
export default DynamicRouting;
