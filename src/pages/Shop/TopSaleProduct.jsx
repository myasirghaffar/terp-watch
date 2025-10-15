import {
  FaStar,
  FaRegStar,
  FaRegHeart,
  FaHeart,
  FaRegEye,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import { addToWishlist, removeFromWishlist } from "../../store/favoriteSlice";
import { useNavigate } from "react-router-dom";
import { demoproduct } from "../../assets/images/images";
import { toast } from "react-toastify";
import AverageRating from "../home-components/AverageRating";

 
const TopSaleProduct = ({ product }) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorite.favoriteItems);
  const isFavorite = favorites.some((item) => item._id === product._id);
  const navigate = useNavigate()

  const user = useSelector((state) => state.userAuth);

  if (!product) return null;

  const handleAddToCart = () => {
    dispatch(addToCart({...product, id: product._id}));
    toast.success('Product added to cart')
  };

  const toggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFromWishlist(product._id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => {
      const uniqueKey = `star-${rating}-${i}`;
      return i < rating ? (
        <FaStar key={uniqueKey} className="text-secondary inline" />
      ) : (
        <FaRegStar key={uniqueKey} className="text-secondary inline" />
      );
    });
  };

  return (
    <div className="flex border border-gray-200 p-4 rounded-md hover:shadow-md transition" /* onClick={()=>navigate(`/shop/${product._id}`)} */>
      <div className="w-2/4">
        <img
          src={`https://twb.workbrink.com${product.images?.[0]}`}
          alt={product.title || "/productImage"}
          className="w-full h-32 object-cover"
          onError={(e) => {
            e.target.onerror = null
            e.target.src = demoproduct
          }}
        />
      </div>
      <div className="w-2/4 pl-4" onClick={(e)=>e.stopPropagation()}>
        <h3 className="font-semibold text-lg">{product.title}</h3>
        <p className="text-sm text-gray-600 mb-2">{product.description}</p>
        <div className="mb-2">
          <AverageRating ratings={product.ratings} />
        </div>
        <div className="flex items-center mb-3">
          <span className="text-gray-400 line-through mr-2">
            ${product.oldPrice}
          </span>
          <span className="text-primary font-bold">${product.price}</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleAddToCart}
            className="bg-secondary text-primary px-3 py-2 rounded-full text-sm hover:bg-yellow-500 transition"
          >
            Add to Cart
          </button>
          {user?.user?.user?.role === "user" && <button
            onClick={toggleFavorite}
            className="border border-gray-300 p-1 rounded-md hover:bg-gray-100 transition"
          >
            {isFavorite ? (
              <FaHeart className="text-red-500" />
            ) : (
              <FaRegHeart className="text-gray-500" />
            )}
          </button>}
          <button className="border border-gray-300 p-1 rounded-md hover:bg-gray-100 transition">
            <FaRegEye className="text-gray-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopSaleProduct;
