import React from "react";
import BlogContent from "./BlogContent";
import Testimonial from "./Testimonial";
import LatestNews from "./LatestNews";

function Result() {
  return (
    <div className="min-h-screen px-4">
      <div className="container mx-auto max-w-4xl">
        <Testimonial />
        <BlogContent />
      </div>
    </div>
  );
}

export default Result;
