import { useState } from "react";
import { Helmet } from "react-helmet-async";

import Partners from "../components/Partners";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import ProductSection from "../components/ProductSection";
import CartSidebar from "../components/CartSidebar";
import OrderForm from "../components/OrderForm";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home({
  cart,
  setCart,
  isCartOpen,
  setIsCartOpen,
}) {

  return (
    <>
        <Helmet>
        <title>
          Mbangun Lab | Supplier Bahan Kimia & Reagen Laboratorium
        </title>

        <meta
          name="description"
          content="Supplier bahan kimia, reagen laboratorium, media kultur, dan kebutuhan penelitian terpercaya di Indonesia."
        />
      </Helmet>
      
      <Navbar
        cart={cart}
        setIsCartOpen={setIsCartOpen}
      />

      <Hero />

      <Partners />

      <ProductSection
        cart={cart}
        setCart={setCart}
        setIsCartOpen={setIsCartOpen}
      />

      <CartSidebar
        cart={cart}
        setCart={setCart}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />

      <OrderForm cart={cart} />

      <Contact />
    </>
  );
}