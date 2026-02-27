import { useLocation } from "react-router-dom";

const Details = () => {
  const data = useLocation();
  console.log(data);
  return <h3>Details Component: Data from route: {data.state.name}</h3>;
};
export default Details;
