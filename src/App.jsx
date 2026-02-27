import { useState } from "react";
import React from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { EventHandler } from "./components/EventHandler";
import { AssignementOne } from "./components/AssignmentOne";
import { Home } from "./components/AssignmentTwo/Home";
import { UIElements } from "./components/AssignmentThree/UIElements";
import DispalyMenu from "./components/AssignmentFour/DisplayMenu";
import DisplayProducts from "./components/AssignmentFour/DisplayProducts";
import ProductsOrders from "./components/AssignmentFive/ProductsOrders";
import ProductList from "./components/AssignmentFive/ProductList";
import DarkLightModes from "./components/AssignmentSix/DarkLightModes";
import CountryState from "./components/AssignmentSix/CountryState";
import ProductRating from "./components/AssignmentSix/ProductRating";
import Accordion from "./components/AssignmentSix/Accordion";
import Products from "./components/AssignmentSeven/Products";
import Reviews from "./components/AssignmentSeven/Reviews";
import ProductsList from "./components/AssignmentEight/ProductsList";
import ProductLayout from "./components/AssignmentEight/ProductLayout";
import ListOfProducts from "./components/AssignmentEight/ListOfProducts";
import TestUseEffect from "./components/AssignmentEight/TestUSeEffect";
import FlashSale from "./components/AssignmentEight/FlashSale";
import ProductFilter from "./components/AssignmentEight/ProductFilter";
import TestUseRef from "./components/AssignmentNine/TestUseRef";
import ProductFilterSort from "./components/AssignmentEight/ProductFilterSort";
import TestReactRouter from "./components/AssignmentTen/TestReactRouter";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import DynamicRouting from "./components/AssignmentTen/DynamicRouting";
import ProductsDataList from "./components/AssignmentEleven/ProductsDataList";
import Cart from "./components/AssignmentEleven/Cart";
import Login from "./components/RouterMajorAssignment/Login";
import About from "./components/AssignmentTen/About";
import Contact from "./components/AssignmentTen/Contact";
import Orders from "./components/AssignmentFive/Orders";
import NotFound from "./components/AssignmentTen/NotFound";
import RoutingProducts from "./components/RouterMajorAssignment/RoutingProducts";
import HomeDashboard from "./components/RouterMajorAssignment/HomeDashBoard";
import SignUp from "./components/ControlledComponents/SignUp";
import SignUpForm from "./components/UnControlledComponents/SignUpForm";

function App() {
  return (
    <BrowserRouter>
      {/* <AssignementOne /> */}
      {/* <Home />
      <UIElements /> */}
      {/* <DispalyMenu /> */}
      {/* <DisplayProducts /> */}
      {/* <ProductList /> */}
      {/* <DarkLightModes /> */}
      {/* <CountryState /> */}
      {/* <ProductRating /> */}
      {/* <Accordion /> */}
      {/* <Products />
      <Reviews /> */}
      {/* <ProductsList /> */}
      {/* <ProductLayout /> */}
      {/* <TestUseEffect /> */}
      {/* <FlashSale /> */}
      {/* <ListOfProducts /> */}
      {/* <ProductFilter /> */}
      {/* <ProductFilterSort /> */}
      {/* <TestUseRef /> */}
      {/* <TestReactRouter /> */}
      {/* <DynamicRouting /> */}
      {/* <Routes>
        <Route path="/" element={<ProductsDataList />} />
        <Route path="/cart/id/:id/name/:name/price/:price" element={<Cart />} />
      </Routes> */}

      {/* <ProductsDataList /> */}
      {/* <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/products" element={<RoutingProducts />}></Route>
        <Route
          path="/orders"
          element={
            <Login>
              <Orders />
            </Login>
          }
        ></Route>
        <Route path="*" element={<NotFound />}></Route>
      </Routes> */}
      {/* <HomeDashboard /> */}
      {/* <Login /> */}
      {/* <SignUp /> */}
      <SignUpForm />
    </BrowserRouter>
  );
}

export default App;
