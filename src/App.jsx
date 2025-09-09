import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbars from "../src/components/Navbar";
import Home from "../src/pages/Home";
import Products from "../src/pages/Products";
import Carts from "../src/pages/Carts";
import Footer from "./components/Footer";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import Testimonials from "./pages/Testimonials";
import ThankYou from "./pages/ThankYou";
import UpdateProduct from "./pages/UpdateProducts"; // ✅ fixed import

function App() {
  return (
    <Router>
      <Navbars />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/carts" element={<Carts />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="updated" element={<UpdateProduct />} /> {/* ✅ clearer path */}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
