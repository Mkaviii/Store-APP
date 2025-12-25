import React from "react";
import { Routes, Route } from "react-router-dom";
import Products from "./pages/products";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";
import { CartProvider } from "./context/CartContext";

const App = () => {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={<h2>Page Not Found</h2>} /> {/* optional 404 */}
      </Routes>
    </CartProvider>
  );
};

export default App;

