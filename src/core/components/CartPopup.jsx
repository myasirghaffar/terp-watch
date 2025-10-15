import { useDispatch, useSelector } from "react-redux";
import { X, Minus, Plus } from "lucide-react";
import demy from "../../assets/images/demo-product.png";
import { decrementQuantity, incrementQuantity, removeFromCart,} from "../../store/cartSlice";
import { useNavigate } from "react-router-dom";
import { demoproduct } from "../../assets/images/images";

const CartPopup = ({ isOpen, onClose }) => {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const increaseQuantity = (id) => {
    dispatch(incrementQuantity({ id }));
  };

  const decreaseQuantity = (id) => {
    dispatch(decrementQuantity({ id }));
  };

  const removeCartItem = (id) => {
    dispatch(removeFromCart({ id }));
  };

  // Calculate total price
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-[400px] bg-white z-50 shadow-xl">
        <div className="p-6 h-screen" style={{
          overflowY:'scroll'
        }}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Cart</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Render Cart Items */}
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                {/* Product Image */}
                <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={item.image || demy} // Ensure you have a valid image URL in item.image
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.src = demoproduct
                    }}
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-primary">{item.title}</h3> {/* item.title */}
                  <div className="flex justify-between items-center mt-2">
                    {/* Quantity Control */}
                    <div className="flex items-center gap-3">
                      <button
                        className="text-primary hover:bg-gray-100 rounded-full p-1"
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span>{item.quantity}</span> {/* item.quantity */}
                      <button
                        className="text-primary hover:bg-gray-100 rounded-full p-1"
                        onClick={() => increaseQuantity(item.id)}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-primary font-bold">${(item.price * item.quantity).toFixed(2)}</span> {/* item.price */}
                  </div>
                </div>
                <button
                  className="text-gray-400 hover:text-primary text-sm"
                  onClick={() => removeCartItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          {cartItems.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">Your cart is empty</p>
            </div>
          )}
          {cartItems.length > 0 && (
            <div className="mt-6 pt-4 border-t">
              <div className="flex justify-between items-center mb-4">
                <span className="font-bold">Total</span>
                <span className="font-bold text-primary">${total.toFixed(2)}</span>
              </div>
              <button
  className="w-full bg-secondary hover:bg-secondary-light text-primary rounded-full py-2 font-semibold"
  onClick={() => {
    navigate("/checkout"); 
    onClose(); 
  }}
>
  Proceed to Checkout
</button>


            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartPopup;
