import React from "react";
import Avatar from "./Avatar";
import { profile } from "../../assets/images/images";
import { format } from "date-fns";


function Comment({ comment }) {
  return (
    <div className="flex gap-4 mb-6">
      <div className="flex-shrink-0">
        <Avatar
          src={comment?.user?.avatar || profile}
          alt={comment?.user?.username}
          size="md"
        />
      </div>
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full mb-2">
          <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4">
            <h3 className="text-primary font-nunito font-bold text-[17px] leading-[22px] tracking-[0px]">
              {comment?.user?.username}
            </h3>
            <span className="text-sm text-gray-custom font-montserrat font-semibold text-[14px]">
              {format(comment?.createdAt, "MMM dd, yyyy")}
            </span>
          </div>
          {/* <button className="text-primary-custom hover:text-primary text-sm font-nunito font-bold text-[17px] leading-[22px] tracking-[0px]  sm:mt-0 text-left sm:text-right">
            Reply
          </button> */}
        </div>
        <p className="text-gray-custom font-montserrat font-normal text-[17px]">
          {comment?.comment}
        </p>
      </div>
    </div>
  );
}

export default Comment;
