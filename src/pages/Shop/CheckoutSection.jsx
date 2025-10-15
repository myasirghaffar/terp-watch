"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaMinus, FaPlus, FaTimes } from "react-icons/fa";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { decrementQuantity, incrementQuantity, removeFromCart } from "../../store/cartSlice";
import demy from "../../assets/images/demo-product.png";
import axiosInstance from "../../axios/axios";
import { loadStripe } from "@stripe/stripe-js";
import axios from "axios";

const stripePromise = loadStripe("pk_test_51R4bAoP7C2KVjUke71eZL431g2YGGUZN8omiT7EXU4JeUtsrYuTDwIKiD7ioqCsiNIJ4NJBDe9ULyUfExKqBp7py00Jee9D6I9");

const CheckoutSection = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.userAuth);

  // Get cart items from Redux store instead of local state
  const cartItems = useSelector((state) => state.cart.cartItems);

  const [shippingInfo, setShippingInfo] = useState({
    address: "",
    city: "",
    phone: "",
  });

  const [errors, setErrors] = useState({
    address: "",
    city: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false)

  const validateForm = () => {
    let valid = true;
    let newErrors = { address: "", city: "", phone: "" };

    const alphanumericRegex = /^[a-zA-Z0-9\s]+$/;

    if (!shippingInfo.address.trim()) {
      newErrors.address = "Address is required.";
      valid = false;
    } else if (!alphanumericRegex.test(shippingInfo.address)) {
      newErrors.address = "Address should not contain special characters.";
      valid = false;
    }

    if (!shippingInfo.city.trim()) {
      newErrors.city = "City is required.";
      valid = false;
    } else if (!alphanumericRegex.test(shippingInfo.city)) {
      newErrors.city = "City should not contain special characters.";
      valid = false;
    }

    if (!/^\d{10,}$/.test(shippingInfo.phone)) {
      newErrors.phone = "Phone must be at least 10 digits.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        setLoading(true)
        const products = cartItems.map((item) => ({ productId: item.id, quantity: item.quantity }));

        if (user.user?.role === "user") {
          const { data } = await axios.post(
            "https://twb.workbrink.com/api/products/checkout-session",
            {
              products,
              address: shippingInfo,
            },
            {
              headers: {
                Authorization: `Bearer ${user.token}`,
                "Content-Type": "application/json",
              },
            }
          );

          const stripe = await stripePromise;

          await stripe.redirectToCheckout({ sessionId: data.session.id });
        } else {
          localStorage.setItem("redirectAfterLogin", window.location.pathname);

          toast.error("Please log in to continue to checkout.", {
            position: "top-right",
          });

          navigate("/user/login");
        }
      } catch (error) {
        toast.error(error.response?.data?.message || "Please login again", { position: "top-right" });
      } finally{
        setLoading(false)
      }
    }
  };

  // Use Redux actions instead of local state updates
  const handleRemoveItem = (id) => {
    dispatch(removeFromCart({ id }));
    toast.info("Item removed from cart", { position: "top-right" });
  };

  const handleQuantityChange = (id, amount) => {
    if (amount > 0) {
      dispatch(incrementQuantity({ id }));
    } else {
      dispatch(decrementQuantity({ id }));
    }
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    toast.success("Shipping Info Submitted!", { position: "top-right" });
  };

  // Calculate subtotal using the same logic as CartPopup
  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <div className='container mx-auto px-4 py-12'>
      <div className='flex flex-col lg:flex-row gap-8'>
        <div className='w-full lg:max-w-3/4 bg-white shadow-lg p-6 rounded-lg'>
          <div className='flex justify-between items-center mb-6'>
            <h2 className='text-xl font-bold'>Products</h2>
            <h2 className='text-xl font-bold'>{cartItems.length} Items</h2>
          </div>

          {cartItems.length === 0 ? (
            <div className='text-center py-8'>
              <p className='text-gray-500'>Your cart is empty</p>
              <button onClick={() => navigate("/shop")} className='mt-4 text-primary hover:underline'>
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className='space-y-4'>
                {cartItems.map((item) => (
                  <div key={item.id} className='flex items-center gap-4 border-b pb-4'>
                    <img src={item.image || demy} alt={item.title || item.name} className='w-20 h-20 object-cover' />
                    <div className='flex-1'>
                      <div className='flex justify-between items-start'>
                        <div>
                          <h3 className='font-medium text-primary'>{item.title || item.name}</h3>
                          {item.weight && <p className='text-sm text-gray-500'>{item.weight}</p>}
                        </div>
                        <button onClick={() => handleRemoveItem(item.id)} className='text-gray-400 hover:text-gray-600'>
                          <FaTimes />
                        </button>
                      </div>
                      <div className='flex justify-between items-center mt-2'>
                        <div className='flex items-center gap-2'>
                          <button onClick={() => handleQuantityChange(item.id, -1)} className='text-primary'>
                            <FaMinus size={12} />
                          </button>
                          <span className='w-8 text-center'>{item.quantity}</span>
                          <button onClick={() => handleQuantityChange(item.id, 1)} className='text-primary'>
                            <FaPlus size={12} />
                          </button>
                        </div>
                        <div className='text-right'>
                          {item.oldPrice && <span className='text-gray-400 line-through text-sm mr-2'>${item.oldPrice}</span>}
                          <span className='text-primary font-bold'>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate("/shop")} className='text-primary hover:underline mt-4'>
                Continue Shopping
              </button>
            </>
          )}
        </div>

        <div className='lg:w-1/3 bg-gray-50 p-8 rounded-lg shadow-lg'>
          <h2 className='text-xl font-bold mb-6'>Order Summary</h2>
          <div>
            <h3 className='font-medium mb-4'>Calculate Shipping</h3>
            <form onSubmit={handleCheckout} className='space-y-4'>
              <div>
                <input
                  type='text'
                  placeholder='Address'
                  className='w-full px-4 py-2 border border-gray-200 rounded-full'
                  value={shippingInfo.address}
                  onChange={(e) => {
                    setShippingInfo({ ...shippingInfo, address: e.target.value });
                    setErrors((prev) => ({ ...prev, address: "" }));
                  }}
                />
                {errors.address && <p className='text-red-500 text-sm'>{errors.address}</p>}
              </div>

              <div>
                <input
                  type='text'
                  placeholder='City'
                  className='w-full px-4 py-2 border border-gray-200 rounded-full'
                  value={shippingInfo.city}
                  onChange={(e) => {
                    setShippingInfo({ ...shippingInfo, city: e.target.value });
                    setErrors((prev) => ({ ...prev, city: "" }));
                  }}
                />
                {errors.city && <p className='text-red-500 text-sm'>{errors.city}</p>}
              </div>

              <div>
                <input
                  type='text'
                  placeholder='Phone'
                  className='w-full px-4 py-2 border border-gray-200 rounded-full'
                  value={shippingInfo.phone}
                  onChange={(e) => {
                    setShippingInfo({ ...shippingInfo, phone: e.target.value });
                    setErrors((prev) => ({ ...prev, phone: "" }));
                  }}
                />
                {errors.phone && <p className='text-red-500 text-sm'>{errors.phone}</p>}
              </div>
            </form>

            <div className='mt-6 space-y-2'>
              <div className='flex justify-between'>
                <span>Item {cartItems.length}</span>
                <span>${calculateSubtotal().toFixed(2)}</span>
              </div>
              <div className='flex justify-between'>
                <span>Shipping</span>
                <span className='text-green-600'>Free</span>
              </div>
              <div className='flex text-primary justify-between font-bold pt-2 border-t'>
                <span>Total</span>
                <span>${calculateSubtotal().toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className='w-full bg-secondary text-primary rounded-full py-2 font-semibold mt-6'
              disabled={cartItems.length === 0 || loading}
            >
              {loading ?'Submitting...' : cartItems.length === 0 ? "Cart is Empty" : "Checkout"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSection;
