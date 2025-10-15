import React from "react";
import { FaRegStar, FaStar } from "react-icons/fa";

function AverageRating({ ratings = [] }) {
  const avg = ratings?.reduce((acc, item) => acc + +item.stars || 0, 0) / ratings?.length || 0;
  
  const averageRating = Math.round(avg);
  return (
    <div className='flex items-center gap-2'>
      <div className='flex'>
        {[...Array(5)].map((_, index) => (
          <span key={index}>
            {index < averageRating ? <FaStar className='text-secondary w-4 h-4' /> : <FaRegStar className='text-secondary w-4 h-4' />}
          </span>
        ))}
      </div>
      <span className='text-gray-500'>({avg.toFixed(1)})</span>
    </div>
  );
}

export default AverageRating;
