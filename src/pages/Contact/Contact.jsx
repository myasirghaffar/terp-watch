
import React from "react";
import HeroSection from "../../core/components/HeroSection";
import ContactForm from "./ContactForm";
import Newsletter from "../../core/components/NewsLetter";


function Blog() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title={"Contact Us"}
        desc={
          " "
        }
        leftBreadCrumTitle={"Pages"}
        breadCrumTitle={"Contact Us"}
      />
      <ContactForm />
      <div className=" px-8 sm:px-6 lg:px-8">
        <Newsletter />
      </div>
    </div>
  );
}

export default Blog; 
