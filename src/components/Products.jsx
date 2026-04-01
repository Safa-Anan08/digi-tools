import { products } from "../data/products";
import ProductCard from "./ProductCard";

const Products = ({ addToCart }) => {
  return (
    <div className="max-w-7xl mx-auto px-6">
    <div className="grid md:grid-cols-3 gap-6 p-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
    </div>
    </div>
  );
};

export default Products;