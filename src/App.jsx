import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from"./components/Footer";

function App() {
  const location = useLocation();
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
  console.log("Page visited:", location.pathname);
  }, [location]);

  useEffect(() => {
  function generateVisitorId() {
    return "visitor_" + Math.random().toString(36).substring(2, 12);
  }

  function setCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 86400000).toUTCString();
    document.cookie = `${name}=${value}; expires=${expires}; path=/`;
  }

  function getCookie(name) {
    return document.cookie
      .split("; ")
      .find(row => row.startsWith(name + "="))
      ?.split("=")[1];
  }

  let visitorId = getCookie("visitorId");

  if (!visitorId) {
    visitorId = generateVisitorId();
    setCookie("visitorId", visitorId, 365);
    console.log("New visitor:", visitorId);
  } else {
    console.log("Returning visitor:", visitorId);
  }
}, []);

  return (
    <>
    <Routes>
      <Route
        path="/"
        element={
          <Home
            cart={cart}
            setCart={setCart}
            isCartOpen={isCartOpen}
            setIsCartOpen={setIsCartOpen}
          />
        }
      />

      <Route
        path="/products"
        element={
          <Products
            cart={cart}
            setCart={setCart}
            isCartOpen={isCartOpen}
            setIsCartOpen={setIsCartOpen}
          />
        }
      />

      <Route
        path="/products/:id"
        element={
          <ProductDetail
            cart={cart}
            setCart={setCart}
            isCartOpen={isCartOpen}
            setIsCartOpen={setIsCartOpen}
          />
        }
      />
    </Routes>
<Footer/>
<FloatingWhatsApp />          
</>
  );
}

export default App;