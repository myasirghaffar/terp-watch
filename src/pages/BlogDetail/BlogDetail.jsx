import React, { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaCalendarAlt,
  FaRegComments,
  FaTimes,
} from "react-icons/fa";
import HeroSection from "../../core/components/HeroSection";
import Result from "./Result";
import LatestNews from "./LatestNews";
import Newsletter from "../../core/components/NewsLetter";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchBlogById } from "../../store/blogs/blogSlice";
import { IMAGE_BASE_URL } from "../../axios/axios";
import { Spinner } from "flowbite-react";
import CommentSection from "./Comments";

function BlogDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { blogDetail, loading, error } = useSelector((state) => state.blogs);
  const socialIcons = [FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn];
  const [showImagePopup, setShowImagePopup] = useState(false);

  useEffect(() => {
    dispatch(fetchBlogById(id));
  }, [dispatch, id]);

  if (loading) {
    <Spinner size="xl" color="info" />;
  }
 const singleBlog = blogDetail?.blog || {};

 const getTrimmedDesc=(desc)=> desc.length > 150 ? desc.slice(0,150).concat('...') : desc

  return (
    <div className="min-h-screen">
      <HeroSection
        title={"Blog Detail"}
        desc={
        ""}
        // desc={singleBlog.description || "Blog description not available"}
        leftBreadCrumTitle="Home"
        breadCrumTitle="Blog Detail"
      />

      <div className="px-4 sm:px-20  container">
        <div className="mx-auto mt-8 w-full   text-center">
          <h2 className="text-primary sm:text-4xl mb-4 font-nunito font-extrabold text-2xl md:text-3xl leading-11">
            {singleBlog.title}
          </h2>
        </div>

        <div className="mx-auto mt-8 w-full ">
          <img
            src={`${IMAGE_BASE_URL}${singleBlog.image}`}
            alt="Blog Post"
            className="w-full h-60 sm:h-80 md:h-96 object-cover rounded-[1.25rem] shadow-lg cursor-pointer hover:opacity-90 transition-opacity"
            onClick={() => setShowImagePopup(true)}
          />
        </div>
        
        {/* Image Popup */}
        {showImagePopup && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
            onClick={() => setShowImagePopup(false)}
          >
            <div className="relative max-w-4xl w-full">
              <button 
                className="absolute top-4 right-4 text-white bg-primary rounded-full p-2 hover:bg-opacity-90"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowImagePopup(false);
                }}
              >
                <FaTimes size={24} />
              </button>
              <img 
                src={`${IMAGE_BASE_URL}${singleBlog.image}`} 
                alt="Blog Post Full Size" 
                className="w-full object-contain max-h-[85vh]"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        )}
        
        <div className="max-w-[80%] mx-auto">
          <div>
            <div className="flex flex-col md:flex-row justify-between items-center mt-6 md:mt-8 text-gray-600">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-primary-custom font-montserrat font-semibold text-sm leading-5 flex items-center">
                  <FaCalendarAlt className="mr-1" />
                  {new Date(singleBlog.createdAt).toLocaleDateString()}
                </span>
                <span className="text-primary-custom font-montserrat font-semibold text-sm leading-5 flex items-center">
                  <FaRegComments className="mr-1" />
                  {singleBlog.comments?.length || 0} Comments
                </span>
              </div>

              <div className="flex gap-3 mt-4 md:mt-0">
                {socialIcons.map((Icon) => (
                  <div
                    key={Icon.name}
                    className="p-2 bg-secondary rounded-full"
                  >
                    <Icon className="text-primary text-lg" />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 md:mt-6">
              <p className="text-lg text-gray-custom font-montserrat font-normal text-[17px] leading-6">
                {singleBlog.content}
              </p>
            </div>
          </div>
          <div
            dangerouslySetInnerHTML={{ __html: singleBlog.description }}
          ></div>
          {singleBlog._id && <CommentSection blog={singleBlog} />}
        </div>
      </div>
      <div className="sm:py-20 py-4 bg-neutral-custom">
        <LatestNews />
      </div>
      <div className="container md:px-20 sm:px-0">
        <Newsletter />
      </div>
    </div>
  );
}

export default BlogDetail;
