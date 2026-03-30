import { useState } from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Stats from "./components/Stats";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Steps from "./components/Steps";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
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
     
           <div className="text-center my-6">
             <button onClick={() => setView("products")} className="btn mx-2">Products</button>
             <button onClick={() => setView("cart")} className="btn mx-2">Cart ({cart.length})</button>
           </div>
     
           {view === "products" ? (
             <Products addToCart={addToCart} />
           ) : (
             <Cart cart={cart} removeFromCart={removeFromCart} checkout={checkout} />
           )}
      
      
      <ToastContainer />
    </>
  );
}

export default App;