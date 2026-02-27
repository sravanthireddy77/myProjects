import { useLocation, useParams } from "react-router-dom";

const ProductDetails = () => {
  const prodData = useLocation();
  console.log(prodData, "navigationState");
  const paramsData = useParams();
  console.log(paramsData, "Params Data");
  return (
    <>
      <h3>ProductDetails Component</h3>
      <p>
        Data Recieved from navigation State: ProductID:{prodData?.state?.id}
        ProductName:
        {prodData?.state?.name}
      </p>
      <p>
        Data Recieved from params: ProductID:{paramsData.id}
        ProductName:
        {paramsData.name}
      </p>
    </>
  );
};
export default ProductDetails;
