import { Link, Route, Routes, useNavigate } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
import Home from "./Home";
import "./TestReactRouter.css";
import Detailes from "./Details";
import Details from "./Details";

const TestReactRouter = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/details",{state:{name:'sam'}});
  };

  return (
    <>
      <h1>React Routing</h1>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/details" element={<Details />}></Route>
      </Routes>
      <h1>Programatic Navigation</h1>
      <button onClick={handleClick}>Redirect</button>
    </>
  );
};
export default TestReactRouter;
