"use client";

import { useState } from "react";
import HeroSection from "../../core/components/HeroSection";
import Newsletter from "../../core/components/NewsLetter";
import { FaStar, FaRegStar, FaPlus, FaMinus, FaRegHeart } from "react-icons/fa";
import ProductCard from "./ProductCard";
import demy from "../../assets/images/demo-product.png";

function ProductDetails() {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [selectedImage, setSelectedImage] = useState(0);

  // Sample product data
  const product = {
    id: 1,
    name: "Caryophellene",
    price: 12.99,
    oldPrice: 14.99,
    rating: 4,
    description:
      "Lorem ipsum dolor sit amet consectetur. Viverra amet sed magna scelerisque adipiscing nunc. Pellentesque nec amet mauris a sem malesuada. Lorem ipsum dolor sit amet consectetur. Viverra amet sed magna scelerisque adipiscing nunc.",
    longDescription:
      "Lorem ipsum dolor sit amet consectetur. Viverra amet sed magna scelerisque adipiscing nunc. Pellentesque nec amet mauris a sem malesuada. Lorem ipsum dolor sit amet consectetur. Viverra amet sed magna scelerisque adipiscing nunc. Pellentesque nec amet mauris a sem malesuada. Lorem ipsum dolor sit amet consectetur. Viverra amet sed magna scelerisque adipiscing nunc. Pellentesque nec amet mauris a sem malesuada.",
    category: "THC 10-15% (Sativa)",
    sku: "PRD-123456",
    tags: ["Caryophellene", "Sativa", "THC"],
    images: [demy, demy, demy, demy],
    specifications: {
      weight: "100g",
      dimensions: "10 × 10 × 10 cm",
      color: "Green",
      material: "Organic",
    },
  };

  // Sample related products
  const relatedProducts = [
    { id: 1, name: "Caryophellene", price: 12.99, rating: 3, image: demy },
    { id: 2, name: "Humulene", price: 4.67, rating: 5, image: demy },
    { id: 3, name: "Myrcene", price: 8.97, rating: 4, oldPrice: 10.97, image: demy },
  ];

  // Render star ratings
  const renderStars = (rating) => {
    return (
      <div className='flex'>
        {[...Array(5)].map((_, index) => (
          <span key={index}>
            {index < rating ? <FaStar className='text-yellow-400 w-4 h-4' /> : <FaRegStar className='text-yellow-400 w-4 h-4' />}
          </span>
        ))}
      </div>
    );
  };

  // Handle quantity change
  const handleQuantityChange = (type) => {
    if (type === "increase") {
      setQuantity(quantity + 1);
    } else if (type === "decrease" && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className='min-h-screen'>
      <HeroSection title={product.name} desc={product.description} leftBreadCrumTitle={"Shop"} breadCrumTitle={product.name} />

      {/* Product Details Section */}
      <div className='container mx-auto px-4 py-12'>
        <div className='flex flex-col lg:flex-row gap-8'>
          {/* Product Images */}
          <div className='lg:w-1/2'>
            <div className='mb-4'>
              <img src={product.images[selectedImage] || "/placeholder.svg"} alt={product.name} className='w-full h-auto object-cover rounded-lg' />
            </div>
            <div className='flex gap-4 overflow-x-auto pb-2'>
              {product.images.map((image, index) => (
                <div
                  key={index}
                  className={`cursor-pointer border-2 rounded-lg ${selectedImage === index ? "border-primary" : "border-transparent"}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    className='w-20 h-20 object-cover rounded-lg'
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className='lg:w-1/2'>
            <h1 className='text-3xl font-bold text-primary mb-2'>{product.name}</h1>
            <div className='flex items-center gap-4 mb-4'>
              <div className='flex'>{renderStars(product.rating)}</div>
              <span className='text-gray-500'>({product?.ratings?.length || 0} customer reviews)</span>
            </div>

            <div className='flex items-center gap-2 mb-4'>
              {product.oldPrice && <span className='text-gray-400 line-through text-lg'>${product.oldPrice}</span>}
              <span className='text-primary text-2xl font-bold'>${product.price}</span>
            </div>

            <p className='text-gray-600 mb-6'>{product.description}</p>

            <div className='flex items-center gap-4 mb-6'>
              <div className='flex items-center border border-gray-300 rounded-full'>
                <button className='px-3 py-2 text-primary' onClick={() => handleQuantityChange("decrease")}>
                  <FaMinus />
                </button>
                <span className='px-4 py-2 text-primary'>{quantity}</span>
                <button className='px-3 py-2 text-primary' onClick={() => handleQuantityChange("increase")}>
                  <FaPlus />
                </button>
              </div>
              <button className='bg-secondary text-primary rounded-full px-6 py-2 font-semibold'>Add to Cart</button>
              <button className='border border-gray-300 rounded-full p-2 text-gray-500 hover:text-primary'>
                <FaRegHeart />
              </button>
            </div>

            <div className='border-t border-gray-200 pt-4 mb-6'>
              <p className='text-gray-600 mb-1'>
                <span className='font-semibold'>Category:</span> {product.category}
              </p>
              <p className='text-gray-600 mb-1'>
                <span className='font-semibold'>SKU:</span> {product.sku}
              </p>
              <div className='flex items-center gap-2'>
                <span className='font-semibold text-gray-600'>Tags:</span>
                <div className='flex flex-wrap gap-2'>
                  {product.tags.map((tag, index) => (
                    <span key={index} className='text-primary hover:underline cursor-pointer'>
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
        <div className='mt-12'>
          <div className='border-b border-gray-200 mb-6'>
            <div className='flex gap-8'>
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

          <div className='mb-12'>
            {activeTab === "description" && (
              <div>
                <p className='text-gray-600'>{product.longDescription}</p>
              </div>
            )}
            {activeTab === "specifications" && (
              <div>
                <table className='w-full border-collapse'>
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value], index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : ""}>
                        <td className='py-3 px-4 font-medium capitalize'>{key}</td>
                        <td className='py-3 px-4 text-gray-600'>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {activeTab === "reviews" && (
              <div>
                {product?.ratings?.length ? (
                  <div className='mb-6'>
                    <h3 className='text-lg font-medium mb-4'>4 reviews for {product.name}</h3>
                    {/* Sample reviews */}
                    {product?.ratings?.map((review) => (
                      <div key={review} className='border-b border-gray-200 pb-4 mb-4'>
                        <div className='flex items-center gap-2 mb-2'>
                          <div className='w-10 h-10 bg-gray-200 rounded-full'></div>
                          <div>
                            <h4 className='font-medium'>Customer {review}</h4>
                            <div className='flex'>{renderStars(5)}</div>
                          </div>
                        </div>
                        <p className='text-gray-600'>Great product! Highly recommended.</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>No reviews yet.</p>
                )}
                {user.user?.user?.role === "user" && (
                  <div>
                    <h3 className='text-lg font-medium mb-4'>Add a review</h3>
                    <form>
                      <div className='mb-4'>
                        <label className='block mb-2 font-medium'>Your rating</label>
                        <div className='flex'>{renderStars(5)}</div>
                      </div>
                      <div className='mb-4'>
                        <label className='block mb-2 font-medium'>Your review</label>
                        <textarea
                          className='w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-1 focus:ring-primary'
                          rows='5'
                        ></textarea>
                      </div>
                      <button className='bg-secondary text-primary rounded-full px-6 py-2 font-semibold'>Submit Review</button>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className='container md:px-20 sm:px-0'>
        <Newsletter />
      </div>
    </div>
  );
}

export default ProductDetails;
