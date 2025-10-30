import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductList from "./components/ProductList";

import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import { Link } from "react-router-dom";
import "./App.css";

const App = () => {
  return (
    <Router>
      <div className="app">
        <header className="header">
        <nav className="navbar">
      <h2 className="logo">EcoShop</h2>
      <div>
        <Link to="/">Home</Link>
       <Link to="/cart">Cart</Link> 
      
        <Link to="/Checkout">checkout</Link>
      </div>
    </nav>
        </header>

        <Routes>
          <Route path="/" element={<ProductList />} />
          {/* <Route path="/" element={<ProductDetail />} /> */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
