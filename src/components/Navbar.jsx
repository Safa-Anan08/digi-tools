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
        <span className="flex items-center gap-1 cursor-pointer">
            <img src={cartImg} className="w-6 h-6" />{cartCount} 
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