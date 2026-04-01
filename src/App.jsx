import { useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Stats from "./components/Stats";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Steps from "./components/Steps";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import Product_cart from "./components/product-cart"
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [cart, setCart] = useState([]);
  const [view, setView] = useState("products");

  const addToCart = (product) => {
    setCart([...cart, product]);
    toast.success("Added to cart!");
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
    toast.error("Removed from cart!");
  };

  const checkout = () => {
    setCart([]);
    toast.success("Checkout successful!");
  };

  return (
    <>
      <Navbar cartCount={cart.length} />
      <Banner />
      <Stats />
      <Product_cart/>
      <div className="flex justify-center my-6">
        <div className="relative flex bg-gray-200 rounded-full p-1 w-60">

       <div
      className={`absolute top-1 bottom-1 w-1/2 rounded-full bg-purple-600 transition-all duration-300 ${
        view === "products" ? "left-1" : "left-1/2" }`}></div>

    <button
      onClick={() => setView("products")}
      className={`relative z-10 w-1/2 text-center py-2 rounded-full ${
        view === "products" ? "text-white" : "text-black"
      }`}  >   Products </button>

    <button
      onClick={() => setView("cart")}
      className={`relative z-10 w-1/2 text-center py-2 rounded-full ${
        view === "cart" ? "text-white" : "text-black"
      }`} >Cart ({cart.length})
    </button>

  </div>
</div>
       
       
      {view === "products" ? (
        <Products addToCart={addToCart} />
      ) : (
        <Cart cart={cart} removeFromCart={removeFromCart} checkout={checkout} />
      )}

      <Steps />
      <Pricing />
      <Footer />
      <ToastContainer />
    </>
  );
}

export default App;