import { ProductList } from "./ProductList";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Component } from "react";

export class Home extends Component {
  render() {
    return (
      <>
        <Header />
        <ProductList />
        <Footer />
      </>
    );
  }
}
