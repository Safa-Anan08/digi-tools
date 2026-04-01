import cartImg from "../assets/icons/shopping-cart.png";

const Navbar = ({ cartCount }) => {
  return (
    <div className="flex justify-between items-center px-10 py-4 shadow-sm bg-white">
      <h1 className="text-2xl font-bold text-purple-600">DigiTools</h1>

      <ul className="hidden md:flex gap-6 text-gray-600">
        <li>Products</li>
        <li>Features</li>
        <li>Pricing</li>
        <li>Testimonials</li>
        <li>FAQ</li>
      </ul>

      <div className="flex items-center gap-4">
        <span className=" relative flex items-center gap-1 cursor-pointer">
            <img src={cartImg} className=" w-6 h-6" />
             <span className="absolute -top-3 left-1/2 -translate-x-1/15  bg-red-500 text-white font-bold text-sm w-5 h-5 rounded-full flex items-center justify-center">
            {cartCount} 
          </span>
        </span>

        <span>Login</span>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-full">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Navbar;