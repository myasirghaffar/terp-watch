"use client";
import HeroSection from "../../core/components/HeroSection";
import ProductDetailsSection from "./ProductDetailsSection";
import Newsletter from "../../core/components/NewsLetter";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductDetails } from "../../store/productsSlice";

function SingleProduct() {
  const { productId } = useParams();
  const [loading, setLoading] = useState(true); 

  const user = useSelector((state) => state.userAuth);
  const { product, error } = useSelector((state) => state.products);

  const dispatch = useDispatch();

  const [trigger, setTrigger] = useState(false)

  useEffect(() => {
    if (productId) {
      const token = user?.token || localStorage?.getItem("token");
        dispatch(fetchProductDetails({ productId, token }));
    } else {
      toast.error("Product ID is missing!");
    }
  }, [dispatch, productId, user?.token, trigger]);

  useEffect(() => {
    if (product) {
      setLoading(false); 
    } else if (error) {
      setLoading(false); 
    }
  }, [product, error]);

  if (loading)
    return (
      <div className='flex justify-center items-center h-64'>
        <div className='animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-secondary'></div>
      </div>
    );
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="min-h-screen">
      <HeroSection
        title={"Product Details"}
        desc={
          "Lorem ipsum dolor sit amet consectetur. Viverra amet sed magna scelerisque adipiscing nunc. Pellentesque nec amet mauris a sem malesuada."
        }
        leftBreadCrumTitle={"Home"}
        breadCrumTitle={"Product Details"}
      />
      {product && Object.keys(product).length > 0 && (
        <div className="container md:px-20 sm:px-0">
          <ProductDetailsSection product={product} setTrigger={setTrigger} />
          <Newsletter />
        </div>
      )}
    </div>
  );
}

export default SingleProduct;
