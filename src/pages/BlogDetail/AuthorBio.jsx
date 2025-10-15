import React from "react";
import Avatar from "./Avatar";
import { profile } from "../../assets/images/images";

function AuthorBio({ author }) {
  return (
    <div
      className='flex flex-col sm:flex-row gap-4 mb-8 p-4 rounded-lg '
      style={{
        paddingLeft: "0",
      }}
    >
      <div className='flex-shrink-0'>
        <Avatar src={author?.avatar || profile} alt={author?.name} size='lg' />
      </div>
      <div>
        <h2
          className=' text-primary mb-2 font-nunito font-bold text-[22px] leading-[27px] tracking-[0px]
'
        >
          {author?.username}
        </h2>
        <p
          className='text-gray-custom font-montserrat font-normal text-[17px] leading-[24px] tracking-[0px]
'
        >
          {author?.email}
        </p>
      </div>
    </div>
  );
}

export default AuthorBio;
