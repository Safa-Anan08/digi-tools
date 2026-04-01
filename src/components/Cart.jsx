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
            <div className="bg-blue-100 py-3 rounded-2xl mb-3 px-5">
            <div key={item.id} className="  flex justify-between items-center py-3 ">
              <div className=" flex justify-between items-center gap-5 py-3">
                 <img src={item.icon} alt={item.name} className="w-6 h-6 object-contain" />
              <div className="flex flex-col flex  items-start">
               <div className="flex items-center gap-2">
     
              <span>{item.name}</span>
               </div>
                   <span>${item.price}</span></div>
              </div>
              
              <button onClick={() => removeFromCart(item.id)} className="text-red-500">
                Remove
              </button>

            </div>
             </div>
          ))}

          <h3 className="mt-4 font-bold text-right">Total: ${total}</h3>

          <button onClick={checkout} className="mt-4 w-full bg-purple-600 text-white py-3 rounded-full">
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
};
export default Cart;