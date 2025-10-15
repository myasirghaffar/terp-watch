import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchTerpenesList } from "../../store/terpenesSlice";
import SpinnerMini from "../../core/components/SpinnerMini";
import { IMAGE_BASE_URL } from "../../axios/axios";

const Products = () => {
  const [showAll, setShowAll] = useState(false);
  const initialCardCount = 5; // Show the first 5 terpenes initially
  
  const dispatch = useDispatch();
  const { terpenesList, loading } = useSelector((state) => state.terpenesList);

  useEffect(() => {
    dispatch(fetchTerpenesList());
  }, [dispatch]);

  // Function to get the image URL
  const getImageUrl = (terp) => {
    if (!terp || !terp.image) {
      return 'https://via.placeholder.com/300x300?text=No+Image';
    }
    
    if (terp.image.startsWith('http')) {
      return terp.image;
    }
    
    // Use direct URL construction - API is returning paths like "/uploads/..."
    return "https://twb.workbrink.com" + terp.image;
  };

  // Function to get the path
  const getTerpPath = (terp) => {
    if (!terp) return "#";
    
    // If it's a full URL, use it
    if (terp.link && (terp.link.startsWith('http://') || terp.link.startsWith('https://'))) {
      return terp.link;
    }
    
    // If it's a relative path, use it
    if (terp.link && terp.link.startsWith('/')) {
      return terp.link;
    }
    
    // Otherwise, construct path from name
    const nameLower = terp.name.toLowerCase();
    if (nameLower.includes("caryophyllene")) return "/carophyllene";
    return `/${nameLower.replace(/[^a-z0-9]/g, '')}`;
  };
  
  // Ensure we have a valid array to work with
  const terpenesArray = Array.isArray(terpenesList) ? terpenesList : [];
  
  // Determine which cards to display based on showAll state
  const displayedProducts = showAll ? terpenesArray : terpenesArray.slice(0, initialCardCount);
  
  // Toggle function for See More button
  const toggleShowAll = () => {
    setShowAll(prev => !prev);
  };

  if (loading && terpenesArray.length === 0) {
    return <div className="py-10 flex justify-center"><SpinnerMini /></div>;
  }

  return (
    <div className="py-10">
      {/* Terpene Cards Grid */}
      <div className="grid grid-cols-3 md:grid-cols-3 gap-2 md:gap-6">
        {/* First card is always the "How these terpenes..." card */}
        <div className="relative rounded-2xl overflow-hidden md:h-[15rem] h-[8rem] group">
          <div className="p-1 flex flex-col gap-3 mt-1">
            <h2 className="text-primary font-nunito font-extrabold md:text-[1rem] lg:text-4xl text-[0.6rem] leading-tight">
              How these terpenes improve your state
            </h2>
            {/* Using the existing See More button for expanding the grid */}
            <button 
              onClick={toggleShowAll}
              className="bg-secondary text-primary rounded-full px-3 py-1 md:px-5 md:py-2 font-nunito text-[0.4rem] font-bold md:text-base w-fit"
            >
              {showAll ? "Show Less" : "See More"}
            </button>
          </div>
        </div>
        
        {/* Display terpenes from API */}
        {displayedProducts.map((terpene) => (
          <div
            key={terpene._id}
            className="relative rounded-2xl overflow-hidden md:h-[15rem] h-[8rem] group"
          >
            <Link to={getTerpPath(terpene)} target={terpene.link?.startsWith('http') ? "_blank" : undefined}>
              <img
                src={getImageUrl(terpene)}
                alt={`Image of ${terpene.name} - ${terpene.type}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.error(`Failed to load image for ${terpene.name}`);
                  e.target.onerror = null; // Prevent infinite loop
                  e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                }}
              />
              <div className="absolute inset-0 bg-primary/60 p-2 flex flex-col justify-end">
                <h3 className="text-white text-[0.6rem] text-start md:text-[1rem] lg:text-2xl font-semibold">
                  {terpene.name}
                </h3>
                <p className="text-white/90 text-[0.4rem] md:text-sm text-start mb-4">{terpene.type}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;