import { useState } from "react";
import { FaCheck } from "react-icons/fa";

const getTagStyle = (type) => {
  switch (type) {
    case "new":
      return "bg-green-200 text-green-700";
    case "best seller":
      return "bg-yellow-200 text-yellow-700";
    case "popular":
      return "bg-purple-200 text-purple-700";
    default:
      return "bg-gray-200 text-gray-600";
  }
};

const ProductCard = ({ product, addToCart }) => {
    const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
  };
  return (
    <div className="relative bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">
      <div className="flex justify-between items-center mb-5">
          <div className="w-15 h-15  flex items-center justify-center rounded-full border-gray-300 border-1 bg-white text-2xl">
              <img src={product.icon} className="w-10 h-10" />
            </div>
      
  
      </div>
        <span className={`absolute top-4 right-4 text-xs px-3 py-1 rounded-full font-medium ${getTagStyle(product.tagType)}`}>
        {product.tag}
      </span>
      <h2 className="font-bold text-lg">{product.name}</h2>
      <p className="text-gray-500 text-sm mt-2">
        {product.description}
      </p>

      <h3 className="text-xl font-bold mt-3">
        ${product.price}
        <span className="text-sm text-gray-400">/{product.period}</span>
      </h3>

      <ul className="mt-3 space-y-1 text-sm text-gray-400">
        {product.features.map((f, i) => (
          <li key={i} className="flex items-center gap-2"><FaCheck className="text-green-500 text-xs" /> {f}</li>
        ))}
      </ul>
      <button
      onClick={handleAdd}
      className={`mt-4 w-full py-2 rounded-full text-white ${
        added
          ? "bg-green-500"
          : "bg-purple-600"}`}>
      {added ? "Added to Cart" : "Buy Now"}
       </button>
    </div>
  );
};
export default ProductCard;