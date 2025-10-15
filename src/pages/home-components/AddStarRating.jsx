import { useState } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";

const StarRating = ({ initialRating = 0, onChange }) => {
  const [rating, setRating] = useState(initialRating);
  const [hover, setHover] = useState(null);

  return (
    <div className="flex">
      {[...Array(5)].map((_, index) => {
        const starValue = index + 1;
        return (
          <span
            key={index}
            onMouseEnter={() => setHover(starValue)}
            onMouseLeave={() => setHover(null)}
            onClick={() => {
              setRating(starValue);
              onChange && onChange(starValue);
            }}
            className="cursor-pointer"
          >
            {starValue <= (hover || rating) ? (
              <FaStar className="text-secondary w-4 h-4" />
            ) : (
              <FaRegStar className="text-secondary w-4 h-4" />
            )}
          </span>
        );
      })}
    </div>
  );
};

export default StarRating;
