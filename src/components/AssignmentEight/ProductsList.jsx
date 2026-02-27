import { useEffect, useState } from "react";
import ProductLayout from "./ProductLayout";
import axios from "axios";

const ProductsList = ({ product }) => {
  return (
    <>
      <>
        <img src={product.image} width="50" />
        <p>
          <b>Category: </b>
          {product.category}
        </p>
        <p>
          <b>price:</b> {product.price}
        </p>
        <p>
          <b>rating:</b> {product.rating.rate}
        </p>
      </>
    </>
  );
};
export default ProductsList;
