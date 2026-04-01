import cartImg from "../assets/icons/shopping-cart.png";

const Navbar = ({ cartCount }) => {
  return (
    <div className="shadow-sm bg-white">
      
      {/* SAME CONTAINER AS BANNER */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* LEFT */}
        <h1 className="text-xl md:text-2xl font-bold text-purple-600">
          DigiTools
        </h1>

        {/* MIDDLE */}
        <ul className="hidden md:flex gap-6 text-gray-600">
          <li>Products</li>
          <li>Features</li>
          <li>Pricing</li>
          <li>Testimonials</li>
          <li>FAQ</li>
        </ul>

        {/* RIGHT */}
        <div className="flex items-center gap-3 md:gap-4">
          
          {/* CART */}
          <span className="relative flex items-center cursor-pointer">
            <img src={cartImg} className="w-5 h-5 md:w-6 md:h-6" />

            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          </span>

          <span className="text-sm md:text-base">Login</span>

          <button className="bg-purple-600 text-white px-4 py-2 rounded-full">
            Get Started
          </button>
        </div>

      </div>
    </div>
  );
};

export default Navbar;