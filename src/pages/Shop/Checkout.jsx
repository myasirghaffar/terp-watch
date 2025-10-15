import { useSelector } from "react-redux";
import HeroSection from "../../core/components/HeroSection";
import CheckoutSection from "./CheckoutSection";
import Newsletter from "../../core/components/NewsLetter";

function Checkout() {
  const cartItems = useSelector((state) => state.cart.cartItems); // Get cart items from Redux

  return (
    <div className="min-h-screen">
      <HeroSection
        title={"Shop"}
        desc={
          "Lorem ipsum dolor sit amet consectetur. Viverra amet sed magna scelerisque adipiscing nunc. Pellentesque nec amet mauris a sem malesuada."
        }
        leftBreadCrumTitle={"Product Detail"}
        breadCrumTitle={"Checkout"}
      />
      
      {/* Pass cart items to CheckoutSection */}
      <CheckoutSection cartItems={cartItems} />

      <div className="container md:px-20 sm:px-0">
        <Newsletter />
      </div>
    </div>
  );
}

export default Checkout;
