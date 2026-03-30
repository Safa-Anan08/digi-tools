const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">
 <img src={product.icon} className="w-10 h-10" />
      <div className="flex justify-between items-center">
       
        <h2 className="font-bold text-lg">{product.name}</h2>
        <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded">
          {product.tag}
        </span>
      </div>

      <p className="text-gray-500 text-sm mt-2">
        {product.description}
      </p>

      <h3 className="text-xl font-bold mt-3">
        ${product.price}
        <span className="text-sm text-gray-400">/{product.period}</span>
      </h3>

      <ul className="mt-3 space-y-1 text-sm">
        {product.features.map((f, i) => (
          <li key={i}>✔ {f}</li>
        ))}
      </ul>

      <button
        onClick={() => addToCart(product)}
        className="mt-4 w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-2 rounded-full"
      >
        Buy Now
      </button>
    </div>
  );
};
export default ProductCard;