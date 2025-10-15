import { Star, Check } from "lucide-react";
import esteban from "../../assets/images/product-sp2.png";
import bgShadow from "../../assets/images/bg.png";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import { toast } from "react-toastify";
import { demoproduct } from "../../assets/images/images";
import AverageRating from "./AverageRating";
import { Link } from "react-router-dom";

const ProductDetails = ({product}) => {
  const dispatch = useDispatch();
  const handleAddToCart = () => {
      const cartProduct = {
        id: product._id,
        title: product.title, // Corrected from product.name to product.title
        price: product.price,
        image: product.images?.[0] 
          ? `https://twb.workbrink.com${product.images[0]}` // Fix the relative path
          : "/fallback-image.jpg",
        quantity: 1,
      };
  
      dispatch(addToCart(cartProduct));
  
      toast.success("Product added to cart");
    };
  return (
    <div className="py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-10 items-center">
        {/* Left Column - Product Image */}
        <div className="relative rounded-2xl overflow-hidden">
          <Link to={`/shop/${product._id}`}>
            <img
              src={`https://twb.workbrink.com${product?.images[0]}`}
              alt="CBD Oil Product"
              className="w-full h-full object-contain rounded-2xl"
              onError={(e) => {
                e.target.onerror = null
                e.target.src = demoproduct
              }}
            />
          </Link>
          <div className="relative">
            <img
              src={bgShadow}
              alt="CBD Oil Product"
              className="w-[300px] h-[300px] absolute bottom-[-100px] left-[-100px]"
            />
          </div>
        </div>

        {/* Right Column - Product Details */}
        <div className="flex flex-col gap-4">
          <Link to={`/shop/${product._id}`}>
            <h1 className="text-primary mb-4 font-nunito font-extrabold text-4xl leading-tight tracking-normal">
              {product?.title}
            </h1>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex">
              <AverageRating ratings={product.ratings} />
            </div>
            <span className="text-gray-light">({product?.ratings?.length || 0})</span>
          </div>

          {/* Description */}
          <p className="text-gray-custom mb-8 font-montserrat font-normal text-lg">
            {product.description}
          </p>

          {/* Product Features */}
          {/* <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-primary-custom flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              <div>
                <span className="text-gray-custom font-montserrat font-normal text-lg">
                  Flavor:
                </span>
                <span className="ml-2 font-montserrat font-semibold text-gray-custom">
                  Sweet, Citrus, Floral
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-primary-custom flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              <div>
                <span className="text-gray-custom font-montserrat font-normal text-lg">
                  Aroma:
                </span>
                <span className="ml-2 font-montserrat font-semibold text-gray-custom">
                  Fresh, Floral
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-primary-custom flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              <div>
                <span className="text-gray-custom font-montserrat font-normal text-lg">
                  Also Found in:
                </span>
                <span className="ml-2 font-montserrat font-semibold text-gray-custom">
                  Chamomile, cananga tree, sage
                </span>
              </div>
            </div>
          </div> */}

          {/* Price and Add to Cart */}
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold text-primary">${product.price}</span>
            <button className="bg-secondary hover:bg-secondary-light text-primary font-bold px-6 py-3 rounded-full"
            onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;