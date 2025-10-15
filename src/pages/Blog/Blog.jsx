import {useEffect, React} from "react";
import HeroSection from "../../core/components/HeroSection";
import BlogData from "./BlogData";
import Newsletter from "../../core/components/NewsLetter";

function Blog() {
  useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
  return (
    <div className="min-h-screen">
      <HeroSection
        title={"Blog"}
        desc={
          ""
        }
        leftBreadCrumTitle={"Home"}
        breadCrumTitle={"Blog"}
      />
      <BlogData />
      <div className=" px-8 sm:px-6 lg:px-8">
        <Newsletter />
      </div>
    </div>
  );
}

export default Blog; 
