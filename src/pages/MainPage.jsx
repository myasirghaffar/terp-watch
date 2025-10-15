import { useSearchParams } from "react-router-dom";
import Footer from "../core/components/Footer";
import Newsletter from "../core/components/NewsLetter";
import PaymentErrorPopup from "../core/components/PaymentErrorPopup";
import PaymentSuccessPopup from "../core/components/PaymentSuccessPopup";
import HeroSection from "./home-components/HeroSection";
import Latestnews from "./home-components/Latestnews";
import MainHeader from "./home-components/MainHeader";
import PopularProducts from "./home-components/PopularProducts";
import ProductDetails from "./home-components/ProductDetails";
import Products from "./home-components/Products";
import Therapeutic from "./home-components/Therapeutic";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/productsSlice";
import { fetchCategories } from "../store/categoriesSlice";
import { setCartItems } from "../store/cartSlice";
import TerpenesNames from "./home-components/TerpenesNames";

const MainPage = () => {
  const [params, setParams] = useSearchParams();
  const { products, loading } = useSelector((state) => state.products);
  const {categories} = useSelector((state) => state.categories);
  const alert = params.get("alert");
  const dispatch = useDispatch();
  const handleClosePopup = () => {
    localStorage.removeItem("cart");
    dispatch(setCartItems([]));
    params.delete("alert");
    setParams(params.toString());
  };

  useEffect(() => {
    if(!products.length) dispatch(fetchProducts())
    if(!categories.length) dispatch(fetchCategories())
  },[])
      
  const featured = categories.find((category) => category.title === "Featured");
  const topSelling = categories.find((category) => category.title === "Top Selling");
  const popularProducts = products.filter((product) => product.category === featured?._id);
  const topSellingProduct = products.find((product) => product.category === topSelling?._id);

  return (
    <>
      <div>
        <MainHeader />
        <div className='container mx-auto md:px-20 sm:px-0'>
        <TerpenesNames />
        </div>
        <div className='container mx-auto md:px-20 sm:px-0'>
          <PopularProducts popularProducts={popularProducts} />
        </div>
        <HeroSection />
        <div className='container md:px-20 sm:px-0'>
          <Products />
          {topSellingProduct && <ProductDetails product={topSellingProduct} />}
        </div>
        <div className='container max-w-6xl'>
          <Newsletter />
        </div>
        
        <div className='container md:px-20 sm:px-0'>
          <Therapeutic />
          <Latestnews />
        </div>
      </div>

      <Footer />

      <PaymentSuccessPopup isOpen={alert === "stripe-success"} onClose={handleClosePopup} onContinue={handleClosePopup} />

      <PaymentErrorPopup isOpen={alert === "stripe-error"} onClose={handleClosePopup} onContinue={handleClosePopup} />
    </>
  );
};

export default MainPage;
