import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbars from "../src/components/Navbar";
import Home from "../src/pages/Home";
import Products from "../src/pages/Products";
import Carts from "../src/pages/Carts";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <Navbars />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="/cart" element={<Carts />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
