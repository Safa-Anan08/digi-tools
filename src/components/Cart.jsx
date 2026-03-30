import cartImg from "../assets/icons/shopping-cart.png";
const Cart = ({ cart, removeFromCart, checkout }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>

      {cart.length === 0 ? (
        <div className=" flex flex-col items-center">
           <img src={cartImg} className="w-10 h-10 mb-3" />
          <p className="text-gray-500">Your cart is empty</p>
        </div>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center border-b py-3">
              <span>{item.icon} {item.name}</span>
              <span>${item.price}</span>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500">
                Remove
              </button>
            </div>
          ))}

          <h3 className="mt-4 font-bold text-right">Total: ${total}</h3>

          <button
            onClick={checkout}
            className="mt-4 w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-full"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};
export default Cart;