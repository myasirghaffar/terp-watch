import { useEffect } from "react";
import HeroSection from "../../core/components/HeroSection"
import ProductSection from "./ProductSection"
import Newsletter from "../../core/components/NewsLetter"

function Shop() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="min-h-screen ">
      <HeroSection
        title={"Shop"}
        desc={
          "Lorem ipsum dolor sit amet consectetur. Viverra amet sed magna scelerisque adipiscing nunc. Pellentesque nec amet mauris a sem malesuada."
        }
        leftBreadCrumTitle={"Home"}
        breadCrumTitle={"Product"}
      />
      <div className="container md:px-20 sm:px-0">
      <ProductSection />
        <Newsletter />
      </div>
    </div>
  )
}

export default Shop

