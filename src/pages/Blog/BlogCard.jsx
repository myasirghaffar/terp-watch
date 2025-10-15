import React from "react";
import { Link } from "react-router-dom";
import { FaRegComments } from "react-icons/fa6";
import { FaCalendarAlt } from "react-icons/fa";

const BlogCard = ({ image, date, comments, title, description, link }) => {
  return (
    <div className="flex flex-col mt-3">
      <Link to={`/blogdetail/${link}`}>
        <div className="overflow-hidden rounded-[1.25rem] mb-4 h-[280px] cursor-pointer">
          <img
            src={image}
            alt={title || "Blog image"}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-1 text-gray-custom font-montserrat font-semibold text-sm leading-5">
          <span className="text-primary-custom font-montserrat font-semibold text-sm leading-5">
            <FaCalendarAlt />
          </span>
          {date}
        </div>
        <div className="flex items-center gap-1 font-montserrat font-semibold text-sm leading-5 text-gray-custom">
          <span className="text-primary-custom font-montserrat font-semibold text-lg leading-5">
            <FaRegComments />
          </span>
          <span>{comments} Comments</span>
        </div>
      </div>
      <h3 className=" text-primary mb-2 hover:text-gray-custom transition-colors  font-nunito font-bold text-xl leading-7">
        {title}
      </h3>
      <div
        dangerouslySetInnerHTML={{ __html: description }}
        className="text-ellipsis   overflow-hidden line-clamp-4"
      ></div>
      {/* <p className="text-gray-custom font-montserrat font-normal text-base leading-6">
        {description}
      </p> */}
    </div>
  );
};

export default BlogCard;
