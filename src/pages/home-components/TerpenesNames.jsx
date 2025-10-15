import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchTerpenesList } from "../../store/terpenesSlice";
import SpinnerMini from "../../core/components/SpinnerMini";
import { IMAGE_BASE_URL } from "../../axios/axios";

const TerpenesNames = () => {
  const dispatch = useDispatch();
  const { terpenesList, loading } = useSelector((state) => state.terpenesList);
  const [refreshKey, setRefreshKey] = useState(0);

  // Fetch on mount and periodically refresh
  useEffect(() => {
    dispatch(fetchTerpenesList());
    
    // Refresh every 30 seconds
    const intervalId = setInterval(() => {
      dispatch(fetchTerpenesList());
    }, 30000);
    
    return () => clearInterval(intervalId);
  }, [dispatch]);

  // Function to map terpene name to the corresponding path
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

  // Function to get the image URL
  const getImageUrl = (terp) => {
    if (!terp || !terp.image) {
      return 'https://via.placeholder.com/128x128?text=No+Image';
    }
    
    if (terp.image.startsWith('http')) {
      return terp.image;
    }
    
    // Use direct URL construction - API is returning paths like "/uploads/..."
    const url = "https://twb.workbrink.com" + terp.image;
    console.log(`Image URL for ${terp.name}:`, url); // Debug log
    return url;
  };

  // Function to determine if a link is external
  const isExternalLink = (link) => {
    return link && (link.startsWith('http://') || link.startsWith('https://'));
  };

  if (loading && (!terpenesList || terpenesList.length === 0)) {
    return (
      <div className="w-full flex justify-center mt-12">
        <SpinnerMini />
      </div>
    );
  }

  const renderTerpeneLink = (terp, idx) => {
    if (!terp || !terp.name) {
      console.warn("Invalid terpene object found:", terp);
      return null;
    }
    
    const path = getTerpPath(terp);
    const isExternal = isExternalLink(path);
    const imageUrl = getImageUrl(terp);
    
    const content = (
      <>
        <div className="w-32 h-32 aspect-square rounded-lg overflow-hidden shadow-sm border border-gray-200 bg-white flex items-center justify-center">
          <img
            src={imageUrl}
            alt={terp.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              console.error(`Failed to load image for ${terp.name}: ${imageUrl}`);
              // Replace with a div containing the first letter of the terpene name
              const parent = e.target.parentNode;
              if (parent) {
                // Create a placeholder element
                const placeholder = document.createElement('div');
                placeholder.className = 'w-full h-full flex items-center justify-center bg-gray-200';
                placeholder.innerHTML = `<span class="text-4xl font-bold text-gray-500">${terp.name.charAt(0)}</span>`;
                
                // Replace the img with the placeholder
                parent.replaceChild(placeholder, e.target);
              }
            }}
          />
        </div>
        <span className="font-bold text-xs mt-1 text-center" style={{fontFamily: 'Nunito, sans-serif'}}>{terp.name}</span>
      </>
    );

    if (isExternal) {
      return (
        <a 
          key={terp._id || idx}
          href={path}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center cursor-pointer"
        >
          {content}
        </a>
      );
    } else {
      return (
        <Link
          key={terp._id || idx}
          to={path}
          className="flex flex-col items-center cursor-pointer"
        >
          {content}
        </Link>
      );
    }
  };

  // Ensure we have a valid array to render
  const terpenesToRender = Array.isArray(terpenesList) ? terpenesList : [];

  return (
    <div className="w-full flex justify-center mt-12">
      <div className="flex gap-6 md:gap-12 overflow-x-auto flex-nowrap px-2 md:px-0 hide-scrollbar" style={{ WebkitOverflowScrolling: "touch" }}>
        {terpenesToRender.length > 0 ? (
          terpenesToRender.map((terp, idx) => renderTerpeneLink(terp, idx))
        ) : (
          <div className="text-gray-500">No terpenes available</div>
        )}
      </div>
    </div>
  );
};

export default TerpenesNames; 