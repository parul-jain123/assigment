import React from "react";
import { Link } from "react-router-dom";
import ProductDetail from "./ProductDetail";
import Checkout from "./Checkout.js";
// import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">EcoShop</h2>
      <div>
        <Link to="/">Home</Link>
        {/* <Link to="/cart">Cart</Link> */}
        <Link to="/product/:id">ProductDetail</Link>
        <Link to="/Checkout">checkout</Link>
      </div>
    </nav>
  );
};

export default Navbar;
