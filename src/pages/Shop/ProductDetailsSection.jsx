import { useEffect, useState } from "react";
import demy from "../../assets/images/demo-product.png";
import { FaStar, FaRegStar, FaPlus, FaMinus, FaRegHeart, FaHeart } from "react-icons/fa";
import TopSaleProduct from "./TopSaleProduct";
import { useDispatch, useSelector } from "react-redux";
import { decrementQuantity, incrementQuantity, addToCart } from "../../store/cartSlice";
import { addToWishlist, removeFromWishlist } from "../../store/favoriteSlice";
import { toast } from "react-toastify";
import axiosInstance from "../../axios/axios";
import { demoproduct } from "../../assets/images/images";
import axios from "axios";
import StarRating from "../home-components/AddStarRating";
import AverageRating from "../home-components/AverageRating";

const BASE_URL = "https://twb.workbrink.com";

const ProductDetailsSection = ({ product, setTrigger }) => {
  const [quantity, setQuantity] = useState(1); // Keep track of quantity locally
  const [activeTab, setActiveTab] = useState("description");
  const [selectedImage, setSelectedImage] = useState(0);
  const [stars, setStars] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [review, setReview] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  // Get favoriteItems from redux state
  const favoriteItems = useSelector((state) => state.favorite.favoriteItems);
  const user = useSelector((state) => state.userAuth);

  useEffect(() => {
    const fetchRelatedProducts = async() => {
      const respose =await axiosInstance.get(`products/${product._id}`)
      
      if (respose.status === 200) {
        setRelatedProducts([respose.data]);
      } else {
        console.error("Failed to fetch related products");
      }
    }
    fetchRelatedProducts();
  },[])

  // Render star ratings
  const renderStars = (rating) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, index) => (
          <span key={index}>
            {index < rating ? (
              <FaStar className="text-secondary w-4 h-4" />
            ) : (
              <FaRegStar className="text-secondary w-4 h-4" />
            )}
          </span>
        ))}
      </div>
    );
  };

  // Handle quantity change
  const handleQuantityChange = (type) => {
    if (type === "increase") {
      setQuantity(prevQuantity => prevQuantity + 1);
      dispatch(incrementQuantity({ id: product._id }));
    } else if (type === "decrease" && quantity > 1) {
      setQuantity(prevQuantity => prevQuantity - 1);
      dispatch(decrementQuantity({ id: product._id }));
    }
  };

  const isInWishlist = favoriteItems.some((item) => item._id === product._id); // Use _id to compare

// Handle Add to Wishlist
const handleWishlistClick = () => {
  if (!product || !product._id) {
    console.error("Product or _id is missing");
    return;
  }

  if (isInWishlist) {
    dispatch(removeFromWishlist(product._id));
  } else {
    dispatch(addToWishlist(product));
  }
};
  // Handle Add to Cart
  const handleAddToCart = () => {
    const cartProduct = {
      id: product._id,
      title: product.title, // Corrected from product.name to product.title
      price: product.price,
      image: product.images?.[0] 
        ? `https://twb.workbrink.com${product.images[0]}` // Fix the relative path
        : "/fallback-image.jpg",
      quantity,
    };

    dispatch(addToCart(cartProduct));

    toast.success("Product added to cart");
  };

  const handleSubmitReview = async(e) => {
    e.preventDefault()
    
    if(review.trim().length < 10) return setError('Review must be at least 10 characters long')
    try {
      const response = await axios.post(`https://twb.workbrink.com/api/products/${product._id}/addrating`, { stars, comment: review }, {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })

      if (response.status === 200) {
        toast.success("Review submitted successfully")
        setReview('')
        setTrigger(prev=>!prev)
      } else {
        toast.error("Failed to submit review")
      }
    } catch (error) {
      console.error("Failed to submit review", error)
      toast.error("Failed to submit review")
    }
  }

  const alreadyRated = product.ratings?.some(rating => rating.postedBy === user.user?.user?.id)

  if (!product) return <p>Product not found</p>;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Product Images */}
        <div className="lg:w-1/2">
          <div className="mb-4">
            <img
              src={`${BASE_URL}${product?.images[selectedImage]}`}
              alt={product?.name}
              className="w-full h-auto object-cover rounded-lg"
              onError={(e) => {
                e.target.onerror = null
                e.target.src = demoproduct
              }}
            />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {product?.images.map((image, index) => (
              <div
                key={index}
                className={`cursor-pointer border-2 rounded-lg ${selectedImage === index ? "border-primary" : "border-transparent"}`}
                onClick={() => setSelectedImage(index)}
              >
                <img
                  src={`${BASE_URL}${image}`}
                  alt={`${product?.name} thumbnail ${index + 1}`}
                  className="w-20 h-20 object-cover rounded-lg"
                  onError={(e) => {
                    e.target.onerror = null
                    e.target.src = demoproduct
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:w-1/2">
          <h1 className="text-3xl font-bold text-primary mb-2">{product?.title}</h1>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex">
              <AverageRating ratings={product.ratings} />
            </div>
            <span className="text-gray-500">({product?.ratings?.length || 0} customer reviews)</span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            {product.oldPrice && <span className="text-gray-400 line-through text-lg">${product.oldPrice}</span>}
            <span className="text-primary text-2xl font-bold">${product.price}</span>
          </div>

          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-gray-300 rounded-full">
              <button className="px-3 py-2 text-primary" onClick={() => handleQuantityChange("decrease")}>
                <FaMinus />
              </button>
              <span className="py-2 text-primary w-7 text-center">{quantity}</span>
              <button className="px-3 py-2 text-primary" onClick={() => handleQuantityChange("increase")}>
                <FaPlus />
              </button>
            </div>
            <button className="bg-secondary text-primary rounded-full px-6 py-2 font-semibold" onClick={handleAddToCart}>Add to Cart</button>
            
            {/* Wishlist Button */}
            {user.user?.user?.role=== 'user' && <button
              className="border border-gray-300 rounded-full p-2 text-gray-500 hover:text-primary"
              onClick={handleWishlistClick}
            >
              {isInWishlist ? (
                <FaHeart className="text-red-500" /> // Filled heart if in wishlist
              ) : (
                <FaRegHeart className="text-gray-500" /> // Empty heart if not in wishlist
              )}
            </button>}
          </div>

          <div className="border-t border-gray-200 pt-4 mb-6">
            <p className="text-gray-600 mb-1">
              <span className="font-semibold">Category:</span> {product.category?.title}
            </p>
            <p className="text-gray-600 mb-1">
              <span className="font-semibold">SKU:</span> {product.sku}
            </p>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-600">Tags:</span>
              <div className="flex flex-wrap gap-2">
                {product.tags?.map((tag, index) => (
                  <span key={index} className="text-primary hover:underline cursor-pointer">
                    {tag}
                    {index < product.tags.length - 1 ? "," : ""}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Tabs */}
      <div className="mt-12">
        <div className="border-b border-gray-200 mb-6">
          <div className="flex gap-8">
            <button
              className={`pb-2 font-medium ${activeTab === "description" ? "text-primary border-b-2 border-primary" : "text-gray-500"}`}
              onClick={() => setActiveTab("description")}
            >
              Description
            </button>
            
            <button
              className={`pb-2 font-medium ${activeTab === "reviews" ? "text-primary border-b-2 border-primary" : "text-gray-500"}`}
              onClick={() => setActiveTab("reviews")}
            >
              Reviews ({product?.ratings?.length || 0})
            </button>
          </div>
        </div>

        <div className="mb-12">
          {activeTab === "description" && (
            <div>
              <p className="text-gray-600">{product.longDescription}</p>
            </div>
          )}
          {activeTab === "specifications" && (
            <div>
              <table className="w-full border-collapse">
                <tbody>
                  {Object.entries(product?.specifications || {}).map(([key, value], index) => (
                    <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                      <td className="py-3 px-4 font-medium capitalize">{key}</td>
                      <td className="py-3 px-4 text-gray-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeTab === "reviews" && (
            <div>
              {product?.ratings?.length ? (
                <div className="mb-6">
                  {/* Sample reviews */}
                  {product?.ratings?.map((review) => (
                    <div key={review._id} className="border-b border-gray-200 pb-4 mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                        <div>
                          <h4 className="font-medium">{review.postedBy?.username || 'Customer'}</h4>
                          <div className="flex">{renderStars(review.stars || 0)}</div>
                        </div>
                      </div>
                      <p className="text-gray-600">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No reviews yet.</p>
              )}
              { user.user?.user?.role=== 'user' && !alreadyRated && <div>
                <h3 className="text-lg font-medium mb-4">Add a review</h3>
                  <div className="mb-4">
                    <label className="block mb-2 font-medium">Your rating</label>
                    <div className="flex">
                      <StarRating initialRating={stars} onChange={setStars}/>
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block mb-2 font-medium">Your review</label>
                    <textarea
                    value={review}
                    onChange={(e) => {
                      setError('')
                      setReview(e.target.value)}}
                      className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-1 focus:ring-primary"
                      rows="5"
                    ></textarea>
                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                  </div>
                  <button className="bg-secondary text-primary rounded-full px-6 py-2 font-semibold" onClick={handleSubmitReview}>
                    Submit Review
                  </button>
               
              </div>}
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Related Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {relatedProducts.map((product) => (
            <TopSaleProduct key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSection;
